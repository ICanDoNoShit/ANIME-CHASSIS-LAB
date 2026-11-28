import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  Crosshair,
  Eye,
  EyeOff,
  Layers,
  Palette,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { StudioToolbar } from './StudioToolbar';
import { useViewportFullscreen } from '../hooks/useViewportFullscreen';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CameraPresetKey,
  ShadingMode,
  applyCameraFovWithDistanceCompensation,
  computeKeyLightPosition,
  createToonGradient,
  makeShadedMaterial,
  setCameraToPreset,
} from '../three/toonMaterials';
import { skeletonMetaById } from '../data/rawSkeletonMeta';
import { muscleMetaById } from '../data/rawMusclesMeta';
import { ArtistAnatomyCard, getArtistCard } from '../data/artistAnatomyCards';
import {
  MuscleDepthLayer,
  getMuscleDistinctColor,
  isSuperficialMuscle,
  matchesMuscleDepthLayer,
} from '../data/muscleDisassemblyData';
import {
  MUSCLES_SCENE_OFFSET,
  MUSCLES_SCENE_SCALE,
  MeshSide,
  fixTriangleWinding,
  splitBilateralMuscleIfClean,
} from '../three/anatomyMeshUtils';

export type AtlasDisplayMode = 'xray' | 'skeleton' | 'muscles' | 'side_by_side';
export type RegionPreset =
  | 'all'
  | 'pelvis_hip'
  | 'torso'
  | 'shoulder'
  | 'arm'
  | 'leg'
  | 'skull_neck';

interface MeshEntry {
  id: string;
  baseId: string;
  side: MeshSide;
  mesh: THREE.Mesh;
  depthMesh?: THREE.Mesh;
  kind: 'bone' | 'muscle';
  rawName: string;
  rawGroup: string;
  baseColor: string;
  baseLocalPos: THREE.Vector3;
  explodeVecLocal: THREE.Vector3;
}

interface HoverInfo {
  baseId: string;
  rawName: string;
  rawGroup: string;
  kind: 'bone' | 'muscle';
  side: MeshSide;
  superficial: boolean;
}

const REGION_LABELS: { id: RegionPreset; labelRu: string; labelEn: string }[] = [
  { id: 'all', labelRu: 'Всё тело', labelEn: 'Full Body' },
  { id: 'pelvis_hip', labelRu: 'Таз + Крепление бедра', labelEn: 'Pelvis + Hip Joint' },
  { id: 'torso', labelRu: 'Торс (Грудь + Живот + Спина)', labelEn: 'Torso (Chest + Abs + Back)' },
  { id: 'shoulder', labelRu: 'Плечевой пояс (Ключицы + Лопатки)', labelEn: 'Shoulder Girdle (Clavicle + Scapula)' },
  { id: 'arm', labelRu: 'Рука и Предплечье', labelEn: 'Arm & Forearm' },
  { id: 'leg', labelRu: 'Нога, Колено и Стопа', labelEn: 'Leg, Knee & Foot' },
  { id: 'skull_neck', labelRu: 'Череп и Шея', labelEn: 'Skull & Neck' },
];

function matchesRegion(baseId: string, kind: 'bone' | 'muscle', rawGroup: string, region: RegionPreset): boolean {
  if (region === 'all') return true;

  if (region === 'pelvis_hip') {
    if (kind === 'bone') {
      return (
        rawGroup === 'Pelvis' ||
        baseId.includes('femur') ||
        baseId.includes('patella') ||
        baseId.includes('sacrum') ||
        baseId.includes('lumbar')
      );
    }
    return rawGroup === 'Hip' || rawGroup === 'Thigh';
  }

  if (region === 'torso') {
    if (kind === 'bone') {
      return rawGroup === 'Thorax' || rawGroup === 'Vertebral column' || rawGroup === 'Pelvis' || baseId.includes('clavicle');
    }
    return rawGroup === 'Chest' || rawGroup === 'Abdomen' || rawGroup === 'Back';
  }

  if (region === 'shoulder') {
    if (kind === 'bone') {
      return (
        baseId.includes('clavicle') ||
        baseId.includes('scapula') ||
        baseId.includes('humerus') ||
        baseId.includes('sternum') ||
        baseId.includes('manubrium') ||
        baseId.includes('rib') ||
        baseId.includes('thoracic') ||
        baseId.includes('cervical')
      );
    }
    return rawGroup === 'Shoulder' || rawGroup === 'Neck' || rawGroup === 'Chest' || baseId === 'trapezius' || baseId === 'latissimus-dorsi';
  }

  if (region === 'arm') {
    if (kind === 'bone') {
      return rawGroup === 'Right upper limb' || rawGroup === 'Left upper limb';
    }
    return rawGroup === 'Shoulder' || rawGroup === 'Upper arm' || rawGroup === 'Forearm' || rawGroup === 'Hand';
  }

  if (region === 'leg') {
    if (kind === 'bone') {
      return rawGroup === 'Right lower limb' || rawGroup === 'Left lower limb' || rawGroup === 'Pelvis';
    }
    return rawGroup === 'Hip' || rawGroup === 'Thigh' || rawGroup === 'Lower leg' || rawGroup === 'Foot';
  }

  if (region === 'skull_neck') {
    if (kind === 'bone') {
      return rawGroup === 'Skull' || baseId.includes('cervical') || baseId.includes('clavicle') || baseId.includes('manubrium');
    }
    return rawGroup === 'Neck' || rawGroup === 'Face and scalp' || rawGroup === 'Chewing';
  }

  return true;
}

function sideLabel(side: MeshSide, isEn: boolean): string {
  if (side === 'left') return isEn ? ' [L]' : ' [Лев.]';
  if (side === 'right') return isEn ? ' [R]' : ' [Прав.]';
  return '';
}

export const RealAnatomyStudio: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { isFullscreen, toggleFullscreen } = useViewportFullscreen();
  const { lang, isEn } = useLanguage();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasLoadError, setHasLoadError] = useState<boolean>(false);

  const [displayMode, setDisplayMode] = useState<AtlasDisplayMode>('xray');
  const [region, setRegion] = useState<RegionPreset>('all');
  const [muscleOpacity, setMuscleOpacity] = useState<number>(85);
  const [depthLayer, setDepthLayer] = useState<MuscleDepthLayer>('all');
  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [halfEcorche, setHalfEcorche] = useState<boolean>(false);
  const [colorByGroup, setColorByGroup] = useState<boolean>(true);
  const [soloBaseIds, setSoloBaseIds] = useState<string[]>([]);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('realistic');
  const [fov, setFov] = useState<number>(38);
  const [lightAzimuth, setLightAzimuth] = useState<number>(35);
  const [lightElevation, setLightElevation] = useState<number>(42);
  const [rimLight, setRimLight] = useState<boolean>(true);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<HoverInfo | null>(null);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [entriesVersion, setEntriesVersion] = useState<number>(0);

  // Three.js mutable refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const lightGizmoRef = useRef<THREE.Mesh | null>(null);
  const gradientTexRef = useRef<THREE.DataTexture | null>(null);

  const anatomyRootRef = useRef<THREE.Group | null>(null);
  const skeletonCarrierRef = useRef<THREE.Group | null>(null);
  const musclesCarrierRef = useRef<THREE.Group | null>(null);
  const depthPrepassMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const clipPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(1, 0, 0), 0));
  const entriesRef = useRef<MeshEntry[]>([]);
  const frameDistanceRef = useRef<number>(6.2);

  // Setup Three.js scene and load local GLBs
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0f16);
    sceneRef.current = scene;

    const width = host.clientWidth || 800;
    const height = host.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.05, 100);
    camera.position.set(2.4, 0.4, 5.6);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, powerPreference: 'high-performance' });
    renderer.localClippingEnabled = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.65;
    controls.maxDistance = 16;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    const grid = new THREE.GridHelper(6, 16, 0x263044, 0x181f2e);
    grid.position.y = -2.1;
    scene.add(grid);

    const hemi = new THREE.HemisphereLight(0xdce8ff, 0x1a1f2c, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7eb, 1.85);
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const fillLight = new THREE.DirectionalLight(0x8bb4ff, 0.45);
    fillLight.position.set(-5, 1, -3);
    scene.add(fillLight);

    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    rim.position.set(0, 3, -6);
    scene.add(rim);
    rimLightRef.current = rim;

    const gizmoGeo = new THREE.SphereGeometry(0.06, 12, 12);
    const gizmoMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.65 });
    const gizmo = new THREE.Mesh(gizmoGeo, gizmoMat);
    scene.add(gizmo);
    lightGizmoRef.current = gizmo;

    const gradTex = createToonGradient(3);
    gradientTexRef.current = gradTex;

    const depthPrepassMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
      depthTest: true,
      side: THREE.FrontSide,
    });
    depthPrepassMatRef.current = depthPrepassMat;

    const anatomyRoot = new THREE.Group();
    const skeletonCarrier = new THREE.Group();
    const musclesCarrier = new THREE.Group();
    anatomyRoot.add(skeletonCarrier, musclesCarrier);
    scene.add(anatomyRoot);
    anatomyRootRef.current = anatomyRoot;
    skeletonCarrierRef.current = skeletonCarrier;
    musclesCarrierRef.current = musclesCarrier;

    const loader = new GLTFLoader();
    let disposed = false;

    Promise.all([
      loader.loadAsync('./models/skeleton.glb'),
      loader.loadAsync('./models/muscles.glb'),
    ])
      .then(([skelGltf, muscGltf]) => {
        if (disposed) return;

        const skelScene = skelGltf.scene;
        const muscScene = muscGltf.scene;

        // Exact manifest alignment from BodyParts3D builds
        muscScene.scale.setScalar(MUSCLES_SCENE_SCALE);
        muscScene.position.copy(MUSCLES_SCENE_OFFSET);

        skeletonCarrier.add(skelScene);
        musclesCarrier.add(muscScene);
        anatomyRoot.updateMatrixWorld(true);

        const entries: MeshEntry[] = [];
        const boneCenters: { pos: THREE.Vector3; group: string }[] = [];

        // 1. Register skeleton bones and collect bone limb cores
        const skelMeshes: THREE.Mesh[] = [];
        skelScene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) skelMeshes.push(obj);
        });

        const rootInv = new THREE.Matrix4().copy(anatomyRoot.matrixWorld).invert();
        const tmpBox = new THREE.Box3();
        const toRootMat = new THREE.Matrix4();

        for (const mesh of skelMeshes) {
          fixTriangleWinding(mesh.geometry);
          const id = mesh.name || mesh.parent?.name || mesh.uuid;
          const meta = skeletonMetaById[id];
          const matColor =
            mesh.material && !Array.isArray(mesh.material) && 'color' in mesh.material
              ? `#${(mesh.material as THREE.MeshStandardMaterial).color.getHexString()}`
              : '#e4d5b7';
          const rawGroup = meta?.group ?? 'Thorax';

          mesh.geometry.computeBoundingBox();
          if (mesh.geometry.boundingBox) {
            mesh.updateWorldMatrix(true, false);
            toRootMat.multiplyMatrices(rootInv, mesh.matrixWorld);
            tmpBox.copy(mesh.geometry.boundingBox).applyMatrix4(toRootMat);
            boneCenters.push({ pos: tmpBox.getCenter(new THREE.Vector3()), group: rawGroup });
          }

          entries.push({
            id,
            baseId: id,
            side: 'center',
            mesh,
            kind: 'bone',
            rawName: meta?.name ?? id,
            rawGroup,
            baseColor: matColor,
            baseLocalPos: mesh.position.clone(),
            explodeVecLocal: new THREE.Vector3(),
          });
        }

        // Helper to find skeletal core axis (X, Z) at height Y for exploded view vectors
        const findBoneCore = (centerRoot: THREE.Vector3, rawGroup: string): THREE.Vector3 => {
          const isArmGroup = rawGroup === 'Upper arm' || rawGroup === 'Forearm' || rawGroup === 'Hand';
          const isLegGroup = rawGroup === 'Thigh' || rawGroup === 'Lower leg' || rawGroup === 'Foot';

          if (isArmGroup || isLegGroup) {
            const targetGroups = isArmGroup
              ? ['Right upper limb', 'Left upper limb']
              : ['Right lower limb', 'Left lower limb'];
            let sumX = 0;
            let sumZ = 0;
            let count = 0;
            const sign = centerRoot.x >= 0 ? 1 : -1;
            const yTol = isArmGroup ? 0.32 : 0.42;
            for (const b of boneCenters) {
              if (!targetGroups.includes(b.group)) continue;
              if ((b.pos.x >= 0 ? 1 : -1) !== sign) continue;
              if (Math.abs(b.pos.y - centerRoot.y) > yTol) continue;
              sumX += b.pos.x;
              sumZ += b.pos.z;
              count++;
            }
            if (count > 0) {
              return new THREE.Vector3(sumX / count, centerRoot.y, sumZ / count);
            }
          }
          // Spine / pelvis / skull centerline core
          return new THREE.Vector3(0, centerRoot.y, -0.04);
        };

        // 2. Collect muscles, fix winding, split clean bilateral halves, and compute exploded vectors
        const rawMuscles: THREE.Mesh[] = [];
        muscScene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) rawMuscles.push(obj);
        });

        for (const origMesh of rawMuscles) {
          fixTriangleWinding(origMesh.geometry);
          const baseId = origMesh.name || origMesh.parent?.name || origMesh.uuid;
          const meta = muscleMetaById[baseId];
          const rawName = meta?.name ?? baseId;
          const rawGroup = meta?.group ?? 'Chest';

          const halves = splitBilateralMuscleIfClean(origMesh, muscScene);
          for (const { mesh, side } of halves) {
            const entryId = side === 'left' ? `${baseId}__L` : side === 'right' ? `${baseId}__R` : baseId;
            mesh.geometry.computeBoundingBox();

            const explodeVecLocal = new THREE.Vector3(0, 0, 1);
            if (mesh.geometry.boundingBox) {
              mesh.updateWorldMatrix(true, false);
              toRootMat.multiplyMatrices(rootInv, mesh.matrixWorld);
              tmpBox.copy(mesh.geometry.boundingBox).applyMatrix4(toRootMat);
              const centerRoot = tmpBox.getCenter(new THREE.Vector3());
              const core = findBoneCore(centerRoot, rawGroup);
              const dir = new THREE.Vector3(
                centerRoot.x - core.x,
                (centerRoot.y - core.y) * 0.12,
                centerRoot.z - core.z,
              );
              if (dir.lengthSq() < 1e-5) {
                dir.set(side === 'left' ? 0.5 : side === 'right' ? -0.5 : 0, 0, centerRoot.z >= 0 ? 1 : -1);
              }
              dir.normalize();
              const magMeters = isSuperficialMuscle(baseId) ? 0.42 : 0.2;
              explodeVecLocal.copy(dir).multiplyScalar(magMeters / 0.625);
            }

            const depthMesh = new THREE.Mesh(mesh.geometry, depthPrepassMat);
            depthMesh.position.copy(mesh.position);
            depthMesh.quaternion.copy(mesh.quaternion);
            depthMesh.scale.copy(mesh.scale);
            depthMesh.renderOrder = 2;
            depthMesh.visible = false;
            mesh.parent?.add(depthMesh);

            entries.push({
              id: entryId,
              baseId,
              side,
              mesh,
              depthMesh,
              kind: 'muscle',
              rawName,
              rawGroup,
              baseColor: '#c25144',
              baseLocalPos: mesh.position.clone(),
              explodeVecLocal,
            });
          }
        }

        entriesRef.current = entries;
        setEntriesVersion((v) => v + 1);
        setIsLoading(false);
      })
      .catch((err) => {
        if (disposed) return;
        console.error('Failed to load GLB anatomy models:', err);
        setHasLoadError(true);
        setIsLoading(false);
      });

    // Picking & Hover raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let isOrbitDragging = false;
    let hoverRafPending = false;
    let lastClientX = 0;
    let lastClientY = 0;

    const isGroupVisible = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };

    const raycastAtClientPos = (clientX: number, clientY: number): MeshEntry | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const visibleMeshes = entriesRef.current
        .filter((en) => en.mesh.visible && isGroupVisible(en.mesh))
        .map((en) => en.mesh);

      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length === 0) return null;
      const hitMesh = hits[0].object as THREE.Mesh;
      return entriesRef.current.find((en) => en.mesh === hitMesh) ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      isOrbitDragging = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (isOrbitDragging || hoverRafPending || entriesRef.current.length === 0) return;
      hoverRafPending = true;
      requestAnimationFrame(() => {
        hoverRafPending = false;
        if (disposed || isOrbitDragging) return;
        const entry = raycastAtClientPos(lastClientX, lastClientY);
        if (!entry) {
          setHoveredInfo((prev) => (prev === null ? null : null));
          return;
        }
        setHoveredInfo((prev) => {
          if (
            prev &&
            prev.baseId === entry.baseId &&
            prev.side === entry.side &&
            prev.kind === entry.kind
          ) {
            return prev;
          }
          return {
            baseId: entry.baseId,
            rawName: entry.rawName,
            rawGroup: entry.rawGroup,
            kind: entry.kind,
            side: entry.side,
            superficial: entry.kind === 'muscle' ? isSuperficialMuscle(entry.baseId) : false,
          };
        });
      });
    };

    const onPointerLeave = () => {
      isOrbitDragging = false;
      setHoveredInfo(null);
    };

    const onPointerUp = (e: PointerEvent) => {
      isOrbitDragging = false;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 5) return;

      const entry = raycastAtClientPos(e.clientX, e.clientY);
      if (entry) {
        setSelectedId(entry.id);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(host);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      gradTex.dispose();
      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry && !disposedGeos.has(obj.geometry)) {
            disposedGeos.add(obj.geometry);
            obj.geometry.dispose();
          }
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m && !disposedMats.has(m)) {
              disposedMats.add(m);
              m.dispose();
            }
          }
        }
      });
      if (!disposedMats.has(depthPrepassMat)) depthPrepassMat.dispose();
      depthPrepassMatRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectedEntry = useMemo(
    () => entriesRef.current.find((e) => e.id === selectedId) ?? null,
    [selectedId, entriesVersion],
  );

  // Keyboard shortcuts: H hide mesh, S solo baseId, R / Esc restore & clear solo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'h' && selectedEntry) {
        if (e.shiftKey && selectedEntry.kind === 'muscle') {
          const siblingIds = entriesRef.current
            .filter((en) => en.baseId === selectedEntry.baseId)
            .map((en) => en.id);
          setHiddenIds((prev) => Array.from(new Set([...prev, ...siblingIds])));
        } else {
          setHiddenIds((prev) => (prev.includes(selectedEntry.id) ? prev : [...prev, selectedEntry.id]));
        }
        setSelectedId(null);
      } else if (k === 's' && selectedEntry && selectedEntry.kind === 'muscle') {
        const bId = selectedEntry.baseId;
        setSoloBaseIds((prev) => (prev.length === 1 && prev[0] === bId ? [] : [bId]));
        if (displayMode === 'muscles') setDisplayMode('xray');
      } else if (k === 'r' || e.key === 'Escape') {
        setHiddenIds([]);
        setSoloBaseIds([]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEntry, displayMode]);

  // Apply 60 FPS Exploded-View offset without rebuilding materials
  useEffect(() => {
    if (entriesRef.current.length === 0) return;
    const t = explodePercent / 100;
    for (const entry of entriesRef.current) {
      if (entry.kind !== 'muscle') continue;
      entry.mesh.position.copy(entry.baseLocalPos).addScaledVector(entry.explodeVecLocal, t);
      if (entry.depthMesh) {
        entry.depthMesh.position.copy(entry.mesh.position);
      }
    }
  }, [explodePercent, entriesVersion]);

  // Apply visibility, alignment mode, depth layers, ecorche clip, colors, transparency & solo
  useEffect(() => {
    const skeletonCarrier = skeletonCarrierRef.current;
    const musclesCarrier = musclesCarrierRef.current;
    const gradTex = gradientTexRef.current;
    const depthPrepassMat = depthPrepassMatRef.current;
    const clipPlane = clipPlaneRef.current;
    if (!skeletonCarrier || !musclesCarrier || !gradTex || !depthPrepassMat || entriesRef.current.length === 0) return;

    const soloSet = new Set(soloBaseIds);
    const soloActive = soloSet.size > 0;

    if (displayMode === 'side_by_side') {
      skeletonCarrier.visible = true;
      musclesCarrier.visible = true;
      skeletonCarrier.position.x = -0.95;
      musclesCarrier.position.x = 0.95;
    } else if (displayMode === 'skeleton') {
      skeletonCarrier.visible = true;
      musclesCarrier.visible = soloActive;
      skeletonCarrier.position.x = 0;
      musclesCarrier.position.x = 0;
    } else if (displayMode === 'muscles') {
      skeletonCarrier.visible = soloActive || halfEcorche;
      musclesCarrier.visible = true;
      skeletonCarrier.position.x = 0;
      musclesCarrier.position.x = 0;
    } else {
      skeletonCarrier.visible = true;
      musclesCarrier.visible = true;
      skeletonCarrier.position.x = 0;
      musclesCarrier.position.x = 0;
    }

    // Midline clip plane: keep anatomical Left (x >= midline), slice anatomical Right (x < midline)
    clipPlane.normal.set(1, 0, 0);
    clipPlane.constant = displayMode === 'side_by_side' ? -0.95 : 0;
    depthPrepassMat.clippingPlanes = halfEcorche ? [clipPlane] : null;
    depthPrepassMat.side = halfEcorche ? THREE.DoubleSide : THREE.FrontSide;
    depthPrepassMat.needsUpdate = true;

    const hiddenSet = new Set(hiddenIds);
    const effectiveOpacity = displayMode === 'xray' && !soloActive ? muscleOpacity / 100 : 1;
    const muscleTransparent = effectiveOpacity < 0.99;

    for (const entry of entriesRef.current) {
      const isMuscle = entry.kind === 'muscle';
      const inRegion = matchesRegion(entry.baseId, entry.kind, entry.rawGroup, region);
      const notHidden = !hiddenSet.has(entry.id);

      let visible = inRegion && notHidden;
      if (isMuscle && visible) {
        if (soloActive) {
          visible = soloSet.has(entry.baseId);
        } else {
          visible = matchesMuscleDepthLayer(entry.baseId, entry.rawGroup, depthLayer);
        }
      }

      entry.mesh.visible = visible;
      if (!visible) {
        if (entry.depthMesh) entry.depthMesh.visible = false;
        continue;
      }

      const isSelected = entry.id === selectedId;
      const muscleHex = colorByGroup ? getMuscleDistinctColor(entry.baseId, entry.rawGroup) : '#c25144';
      const baseHex = isMuscle ? muscleHex : entry.baseColor;
      const gypsumHex = isMuscle ? '#adb6c4' : '#e1e5ed';

      const mat = makeShadedMaterial(baseHex, shadingMode, gradTex, {
        roughness: isMuscle ? 0.48 : 0.65,
        transparent: isMuscle && muscleTransparent,
        opacity: isMuscle ? effectiveOpacity : 1,
        gypsumHex,
        doubleSided: isMuscle && halfEcorche ? true : false,
      });

      if (isMuscle && halfEcorche) {
        mat.clippingPlanes = [clipPlane];
        mat.clipShadows = true;
      }

      if (isSelected && 'emissive' in mat) {
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissive = new THREE.Color(0x3b82f6);
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissiveIntensity = 0.52;
      }

      if (isMuscle && muscleTransparent) {
        if (entry.depthMesh) {
          entry.depthMesh.visible = true;
          entry.depthMesh.renderOrder = 2;
        }
        entry.mesh.renderOrder = isSelected ? 3 : 4;
        mat.depthWrite = false;
        mat.depthTest = true;
        mat.depthFunc = THREE.LessEqualDepth;
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = -1;
        mat.polygonOffsetUnits = -1;
        mat.stencilWrite = true;
        mat.stencilFunc = THREE.NotEqualStencilFunc;
        mat.stencilRef = 1;
        mat.stencilFuncMask = 0xff;
        mat.stencilWriteMask = 0xff;
        mat.stencilFail = THREE.KeepStencilOp;
        mat.stencilZFail = THREE.KeepStencilOp;
        mat.stencilZPass = THREE.ReplaceStencilOp;
      } else {
        if (entry.depthMesh) entry.depthMesh.visible = false;
        entry.mesh.renderOrder = !isMuscle && displayMode === 'xray' ? 1 : 0;
      }

      if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
      else entry.mesh.material?.dispose();
      entry.mesh.material = mat;
    }
  }, [
    displayMode,
    region,
    muscleOpacity,
    depthLayer,
    halfEcorche,
    colorByGroup,
    soloBaseIds,
    shadingMode,
    selectedId,
    hiddenIds,
    entriesVersion,
  ]);

  // Reframe camera smoothly when region or displayMode changes
  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls || entriesRef.current.length === 0) return;

    const box = new THREE.Box3();
    let count = 0;
    for (const entry of entriesRef.current) {
      if (!entry.mesh.visible) continue;
      const carrier = entry.kind === 'bone' ? skeletonCarrierRef.current : musclesCarrierRef.current;
      if (!carrier?.visible) continue;
      entry.mesh.updateWorldMatrix(true, false);
      box.expandByObject(entry.mesh);
      count++;
    }
    if (count === 0) return;

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const dist = (maxDim / 2 / Math.tan(halfFov)) * 1.48;
    frameDistanceRef.current = dist;

    const currentDir = camera.position.clone().sub(controls.target);
    if (currentDir.lengthSq() < 0.001) currentDir.set(0.55, 0.15, 1);
    currentDir.normalize();

    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(currentDir, dist);
    controls.update();
  }, [region, displayMode, entriesVersion]);

  // Update light position and rim light
  useEffect(() => {
    const keyLight = keyLightRef.current;
    const rim = rimLightRef.current;
    const controls = controlsRef.current;
    const gizmo = lightGizmoRef.current;
    if (!keyLight || !controls || !rim || !gizmo) return;

    const pos = computeKeyLightPosition(lightAzimuth, lightElevation, controls.target, 6.5);
    keyLight.position.copy(pos);
    keyLight.target.position.copy(controls.target);
    gizmo.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, controls.target, 3.2));
    rim.visible = rimLight;
  }, [lightAzimuth, lightElevation, rimLight, region]);

  const handleFovChange = (newFov: number) => {
    setFov(newFov);
    if (cameraRef.current && controlsRef.current) {
      applyCameraFovWithDistanceCompensation(cameraRef.current, controlsRef.current.target, newFov);
      controlsRef.current.update();
    }
  };

  const handleCameraPreset = (preset: CameraPresetKey) => {
    if (!cameraRef.current || !controlsRef.current) return;
    setCameraToPreset(cameraRef.current, controlsRef.current.target, preset, frameDistanceRef.current);
    controlsRef.current.update();
  };

  const toggleSoloMuscle = (baseId: string) => {
    setSoloBaseIds((prev) => (prev.length === 1 && prev[0] === baseId ? [] : [baseId]));
    if (displayMode === 'muscles') setDisplayMode('xray');
  };

  const togglePinMuscle = (baseId: string) => {
    setSoloBaseIds((prev) =>
      prev.includes(baseId) ? prev.filter((id) => id !== baseId) : [...prev, baseId],
    );
    if (displayMode === 'muscles') setDisplayMode('xray');
  };

  const selectedCard: ArtistAnatomyCard | null = useMemo(() => {
    if (!selectedEntry) return null;
    return getArtistCard(selectedEntry.baseId, selectedEntry.kind, selectedEntry.rawName, selectedEntry.rawGroup, lang);
  }, [selectedEntry, lang]);

  // Unique muscles matching region + search query for the Disassembly Inspector list
  const regionMuscles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const seen = new Set<string>();
    const list: {
      baseId: string;
      firstEntryId: string;
      titleRu: string;
      rawName: string;
      rawGroup: string;
      color: string;
      superficial: boolean;
    }[] = [];

    for (const en of entriesRef.current) {
      if (en.kind !== 'muscle') continue;
      if (seen.has(en.baseId)) continue;
      if (!q && !matchesRegion(en.baseId, 'muscle', en.rawGroup, region)) continue;

      const card = getArtistCard(en.baseId, 'muscle', en.rawName, en.rawGroup, lang);
      const cardRu = lang === 'ru' ? card : getArtistCard(en.baseId, 'muscle', en.rawName, en.rawGroup, 'ru');
      const cardEn = lang === 'en' ? card : getArtistCard(en.baseId, 'muscle', en.rawName, en.rawGroup, 'en');
      if (
        q &&
        !en.rawName.toLowerCase().includes(q) &&
        !en.baseId.toLowerCase().includes(q) &&
        !cardRu.titleRu.toLowerCase().includes(q) &&
        !cardEn.titleRu.toLowerCase().includes(q)
      ) {
        continue;
      }

      seen.add(en.baseId);
      list.push({
        baseId: en.baseId,
        firstEntryId: en.id,
        titleRu: card.titleRu,
        rawName: en.rawName,
        rawGroup: en.rawGroup,
        color: getMuscleDistinctColor(en.baseId, en.rawGroup),
        superficial: isSuperficialMuscle(en.baseId),
      });
    }

    list.sort((a, b) => Number(b.superficial) - Number(a.superficial));
    return list;
  }, [region, searchQuery, entriesVersion, lang]);

  // Bones matching search query when user types a query
  const searchBones = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const out: { entry: MeshEntry; titleRu: string }[] = [];
    for (const en of entriesRef.current) {
      if (en.kind !== 'bone') continue;
      const card = getArtistCard(en.baseId, 'bone', en.rawName, en.rawGroup, lang);
      const cardRu = lang === 'ru' ? card : getArtistCard(en.baseId, 'bone', en.rawName, en.rawGroup, 'ru');
      const cardEn = lang === 'en' ? card : getArtistCard(en.baseId, 'bone', en.rawName, en.rawGroup, 'en');
      if (
        en.rawName.toLowerCase().includes(q) ||
        en.baseId.toLowerCase().includes(q) ||
        cardRu.titleRu.toLowerCase().includes(q) ||
        cardEn.titleRu.toLowerCase().includes(q)
      ) {
        out.push({ entry: en, titleRu: card.titleRu });
      }
      if (out.length >= 12) break;
    }
    return out;
  }, [searchQuery, entriesVersion, lang]);

  const hoveredTitle = useMemo(() => {
    if (!hoveredInfo) return null;
    return getArtistCard(hoveredInfo.baseId, hoveredInfo.kind, hoveredInfo.rawName, hoveredInfo.rawGroup, lang).titleRu;
  }, [hoveredInfo, lang]);

  const isSelectedSolo = selectedEntry ? soloBaseIds.length === 1 && soloBaseIds[0] === selectedEntry.baseId : false;
  const isSelectedPinned = selectedEntry ? soloBaseIds.includes(selectedEntry.baseId) : false;

  return (
    <div className="studio-layout">
      {/* Left Sidebar: Layers, Disassembly & Muscle List */}
      <aside className="sidebar">
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Layers: Bones & Muscles' : 'Слои: Кости и Мышцы'}</span>
            <Layers size={13} />
          </div>
          <div className="pill-grid">
            {(
              [
                ['xray', isEn ? 'Skeleton + Muscles (X-Ray)' : 'Скелет + Мышцы (Рентген)'],
                ['muscles', isEn ? 'Muscles Only' : 'Только Мышцы'],
                ['skeleton', isEn ? 'Skeleton Only' : 'Только Скелет'],
                ['side_by_side', isEn ? 'Side by Side: Bones | Muscles' : 'Рядом: Скелет | Мышцы'],
              ] as [AtlasDisplayMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className={`pill-btn ${displayMode === mode ? 'active' : ''}`}
                onClick={() => setDisplayMode(mode)}
              >
                {label}
              </button>
            ))}
          </div>

          {displayMode === 'xray' && soloBaseIds.length === 0 && (
            <div className="slider-row" style={{ marginTop: 4 }}>
              <div className="slider-head">
                <span>{isEn ? 'Muscle Opacity' : 'Прозрачность мышц'}</span>
                <strong>{muscleOpacity}%</strong>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={muscleOpacity}
                onChange={(e) => setMuscleOpacity(Number(e.target.value))}
              />
            </div>
          )}
        </div>

        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Muscle Disassembly' : 'Разборка тела на мышцы'}</span>
            <Scissors size={13} />
          </div>

          <button
            type="button"
            className={`pill-btn ${halfEcorche ? 'active' : ''}`}
            onClick={() => {
              const next = !halfEcorche;
              setHalfEcorche(next);
              if (next && displayMode === 'muscles') setDisplayMode('xray');
            }}
          >
            <span>{isEn ? '50/50 Écorché (Bones | Muscles)' : 'Экорше 50/50 (Кости | Мышцы)'}</span>
          </button>

          <div className="toolbar-label" style={{ marginTop: 2 }}>
            {isEn ? 'Muscle Depth Layer:' : 'Этаж глубины мышц:'}
          </div>
          <div className="btn-group" style={{ width: '100%', justifyContent: 'space-between' }}>
            <button
              type="button"
              className={`btn-chip ${depthLayer === 'all' ? 'active' : ''}`}
              onClick={() => setDepthLayer('all')}
            >
              {isEn ? 'All' : 'Все'}
            </button>
            <button
              type="button"
              className={`btn-chip ${depthLayer === 'superficial' ? 'active' : ''}`}
              onClick={() => setDepthLayer('superficial')}
            >
              {isEn ? '1st: Outer' : '1-й: Верхние'}
            </button>
            <button
              type="button"
              className={`btn-chip ${depthLayer === 'deep' ? 'active' : ''}`}
              onClick={() => setDepthLayer('deep')}
            >
              {isEn ? '2nd: Deep' : '2-й: Глубокие'}
            </button>
          </div>

          <div className="slider-row" style={{ marginTop: 2 }}>
            <div className="slider-head">
              <span>{isEn ? 'Muscle Explode Spread' : 'Разлёт мышц (Взрыв-схема)'}</span>
              <strong>{explodePercent}%</strong>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={explodePercent}
              onChange={(e) => setExplodePercent(Number(e.target.value))}
            />
          </div>

          <button
            type="button"
            className={`pill-btn ${colorByGroup ? 'active' : ''}`}
            onClick={() => setColorByGroup((v) => !v)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Palette size={13} /> {isEn ? 'Color-Coded Muscles' : 'Цветные пучки мышц'}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {colorByGroup ? (isEn ? 'On' : 'Вкл') : isEn ? 'Red' : 'Красн.'}
            </span>
          </button>
        </div>

        <div className="panel-section">
          <div className="section-title">{isEn ? 'Body Region (Isolate)' : 'Узел тела (Изоляция)'}</div>
          <div className="pill-grid">
            {REGION_LABELS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`pill-btn ${region === r.id ? 'active' : ''}`}
                onClick={() => setRegion(r.id)}
              >
                {isEn ? r.labelEn : r.labelRu}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? `Region Muscles & Bones (${regionMuscles.length})` : `Мышцы и кости узла (${regionMuscles.length})`}</span>
            <Search size={13} />
          </div>
          <input
            type="text"
            className="search-input"
            placeholder={isEn ? 'Search: deltoid, biceps, femur...' : 'Поиск: deltoid, бицепс, вертел...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {searchBones.length > 0 && (
            <div className="list-scroll" style={{ maxHeight: 120 }}>
              {searchBones.map(({ entry, titleRu }) => (
                <button
                  key={entry.id}
                  type="button"
                  className={`pill-btn ${selectedId === entry.id ? 'active' : ''}`}
                  onClick={() => {
                    setRegion('all');
                    setHiddenIds((prev) => prev.filter((id) => id !== entry.id));
                    if (displayMode === 'muscles') setDisplayMode('xray');
                    setSelectedId(entry.id);
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    🦴 {titleRu}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="list-scroll" style={{ maxHeight: 240 }}>
            {regionMuscles.map((m) => {
              const pinned = soloBaseIds.includes(m.baseId);
              const isSelectedRow = selectedEntry?.baseId === m.baseId;
              return (
                <div key={m.baseId} className={`muscle-list-row ${isSelectedRow ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="muscle-row-main"
                    onClick={() => {
                      const match = entriesRef.current.find(
                        (en) => en.baseId === m.baseId && !hiddenIds.includes(en.id),
                      );
                      setSelectedId(match?.id ?? m.firstEntryId);
                    }}
                    title={m.rawName}
                  >
                    <span className="muscle-dot" style={{ background: colorByGroup ? m.color : '#c25144' }} />
                    <span className="muscle-row-name">{m.titleRu}</span>
                    <span className={`layer-tag ${m.superficial ? 'surf' : 'deep'}`}>
                      {m.superficial ? (isEn ? 'Top' : 'Верх') : isEn ? 'Deep' : 'Глуб'}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`muscle-mini-btn ${pinned ? 'active' : ''}`}
                    title={isEn ? 'Solo on skeleton (this muscle only)' : 'Соло на скелете (только эта мышца)'}
                    onClick={() => toggleSoloMuscle(m.baseId)}
                  >
                    <Crosshair size={12} />
                  </button>
                  <button
                    type="button"
                    className={`muscle-mini-btn ${pinned ? 'active' : ''}`}
                    title={
                      pinned
                        ? isEn
                          ? 'Remove from skeleton stack'
                          : 'Убрать из сборки на скелете'
                        : isEn
                          ? 'Add to skeleton stack'
                          : 'Добавить к сборке на скелете'
                    }
                    onClick={() => togglePinMuscle(m.baseId)}
                  >
                    <Plus size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Center 3D Viewport */}
      <main className={`viewport-wrap ${isFullscreen ? 'viewport-fullscreen' : ''}`}>
        <StudioToolbar
          shadingMode={shadingMode}
          onShadingModeChange={setShadingMode}
          fov={fov}
          onFovChange={handleFovChange}
          lightAzimuth={lightAzimuth}
          onLightAzimuthChange={setLightAzimuth}
          lightElevation={lightElevation}
          onLightElevationChange={setLightElevation}
          rimLight={rimLight}
          onRimLightChange={setRimLight}
          onCameraPreset={handleCameraPreset}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        <div className="canvas-host" ref={hostRef}>
          {isLoading && (
            <div className="loading-banner">
              {isEn ? 'Loading 3D atlas (skeleton & muscles)...' : 'Загрузка 3D-атласа (скелет и мышцы)...'}
            </div>
          )}
          {hasLoadError && (
            <div className="loading-banner" style={{ color: '#f87171' }}>
              {isEn
                ? 'Failed to load local 3D models (/models/skeleton.glb & muscles.glb).'
                : 'Не удалось загрузить локальные 3D-модели (/models/skeleton.glb и muscles.glb).'}
            </div>
          )}

          {/* Top Floating Hover & Solo Assembly Pills */}
          <div className="hud-top-overlay">
            {hoveredInfo && hoveredTitle && (
              <div className="hud-pill hover-pill">
                <span>
                  {hoveredInfo.kind === 'bone' ? '🦴 ' : '💪 '}
                  <strong>{hoveredTitle}</strong>
                  {sideLabel(hoveredInfo.side, isEn)}
                </span>
                {hoveredInfo.kind === 'muscle' && (
                  <span className={`layer-tag ${hoveredInfo.superficial ? 'surf' : 'deep'}`}>
                    {hoveredInfo.superficial ? (isEn ? 'Superficial' : 'Поверхностная') : isEn ? 'Deep' : 'Глубокая'}
                  </span>
                )}
              </div>
            )}

            {soloBaseIds.length > 0 && (
              <div className="hud-pill solo-pill">
                <Sparkles size={13} color="#fbbf24" />
                <span>
                  {isEn
                    ? `Skeleton Stack Mode: ${soloBaseIds.length} muscle(s)`
                    : `Режим сборки на скелете: ${soloBaseIds.length} мышц`}
                </span>
                <button
                  type="button"
                  className="btn-action small"
                  onClick={() => setSoloBaseIds([])}
                >
                  <X size={12} /> {isEn ? 'Show All (Esc)' : 'Показать все (Esc)'}
                </button>
              </div>
            )}
          </div>

          <div className="hud-overlay">
            <div className="hud-pill">
              <span className="desktop-hint">
                {isEn
                  ? 'LMB — Orbit • RMB — Pan • Click — Select • S — Solo on Skeleton • H — Hide'
                  : 'ЛКМ — крутить • ПКМ — сдвиг • Клик — выбрать • S — соло на скелете • H — скрыть'}
              </span>
              <span className="mobile-hint">
                {isEn
                  ? '1 finger — Orbit • 2 fingers — Zoom/Pan • Tap — Select'
                  : '1 палец — крутить • 2 пальца — зум/сдвиг • Тап — выбрать'}
              </span>
            </div>
            {(hiddenIds.length > 0 || explodePercent > 0 || soloBaseIds.length > 0 || halfEcorche || depthLayer !== 'all') && (
              <div className="hud-pill" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {hiddenIds.length > 0 && (
                  <span>{isEn ? `Hidden: ${hiddenIds.length}` : `Скрыто: ${hiddenIds.length}`}</span>
                )}
                <button
                  type="button"
                  className="btn-action small"
                  onClick={() => {
                    setHiddenIds([]);
                    setSoloBaseIds([]);
                    setExplodePercent(0);
                    setHalfEcorche(false);
                    setDepthLayer('all');
                  }}
                >
                  <RotateCcw size={12} /> {isEn ? 'Reset Disassembly (R)' : 'Сбросить разбор (R)'}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Right Sidebar: Artist Card + Solo / Layer Actions */}
      <aside className="sidebar-right">
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Artist Anatomy Card' : 'Карточка Художника'}</span>
          </div>

          {!selectedCard || !selectedEntry ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
              <p style={{ margin: 0 }}>
                {isEn ? (
                  <>
                    Hover or click any <strong>bone</strong> or <strong>muscle</strong> directly on the 3D model!
                  </>
                ) : (
                  <>
                    Наводи курсор или кликай по любой <strong>кости</strong> или <strong>мышце</strong> на 3D-модели!
                  </>
                )}
              </p>
              <div className="fact-box green">
                <div className="fact-label">{isEn ? '🎯 One-by-One Muscle Stacking' : '🎯 Сборка по одной мышце'}</div>
                {isEn ? (
                  <>
                    Click any muscle and hit <strong>"Solo on Skeleton (S)"</strong> to isolate only the bones and that muscle, revealing exact bony insertions. Use <strong>"+ Add to Stack"</strong> to build muscle layers onto bones one at a time.
                  </>
                ) : (
                  <>
                    Кликни по любой мышце и нажми <strong>«Соло на скелете (S)»</strong> — останется только скелет и эта мышца,
                    чтобы увидеть точные точки крепления к костям. Кнопкой <strong>«+ Добавить к сборке»</strong> можно собирать мышцы на костях слой за слоем.
                  </>
                )}
              </div>
              <div className="fact-box purple">
                <div className="fact-label">{isEn ? '⚡ Explode, Depth Layers & Écorché' : '⚡ Взрыв-схема, Этажи и Экорше'}</div>
                {isEn ? (
                  <>
                    <strong>Muscle Explode</strong> fans muscle bellies away from bones, <strong>"2nd: Deep"</strong> peels outer shell muscles (pecs, deltoid, trapezius, gluteus maximus), and <strong>"50/50 Écorché"</strong> splits the body cleanly into bare skeleton and muscles.
                  </>
                ) : (
                  <>
                    <strong>Разлёт мышц</strong> раздвигает мышечные пучки вокруг костей, <strong>«2-й: Глубокие»</strong> снимает верхние мышцы (грудные, дельту, трапецию, ягодичную), а <strong>«Экорше 50/50»</strong> режет тело ровно пополам на кости и мышцы.
                  </>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
                    {selectedCard.kind === 'bone'
                      ? isEn
                        ? '🦴 Bone Landmark'
                        : '🦴 Костный ориентир'
                      : `${isEn ? '💪 Muscle' : '💪 Мышца'}${sideLabel(selectedEntry.side, isEn)}`}
                  </span>
                  {selectedEntry.kind === 'muscle' && (
                    <span className={`layer-tag ${isSuperficialMuscle(selectedEntry.baseId) ? 'surf' : 'deep'}`}>
                      {isSuperficialMuscle(selectedEntry.baseId)
                        ? isEn
                          ? '1st Layer (Outer)'
                          : '1-й этаж (Верх)'
                        : isEn
                          ? '2nd Layer (Deep)'
                          : '2-й этаж (Глуб)'}
                    </span>
                  )}
                </div>
                <h2 style={{ margin: '4px 0 2px', fontSize: 16 }}>{selectedCard.titleRu}</h2>
                <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{selectedCard.latinOrEn}</div>
              </div>

              {/* Quick Disassembly Buttons for selected item */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selectedEntry.kind === 'muscle' && (
                  <div className="two-col">
                    <button
                      type="button"
                      className={`btn-action small ${isSelectedSolo ? 'primary' : ''}`}
                      onClick={() => toggleSoloMuscle(selectedEntry.baseId)}
                    >
                      <Crosshair size={12} />{' '}
                      {isSelectedSolo
                        ? isEn
                          ? 'Exit Solo'
                          : 'Выйти из Соло'
                        : isEn
                          ? 'Solo on Skeleton (S)'
                          : 'Соло на скелете (S)'}
                    </button>
                    <button
                      type="button"
                      className={`btn-action small ${isSelectedPinned && !isSelectedSolo ? 'primary' : ''}`}
                      onClick={() => togglePinMuscle(selectedEntry.baseId)}
                    >
                      <Plus size={12} />{' '}
                      {isSelectedPinned
                        ? isEn
                          ? 'Remove from Stack'
                          : 'Убрать из сборки'
                        : isEn
                          ? 'Add to Stack'
                          : 'Добавить к сборке'}
                    </button>
                  </div>
                )}

                <div className="two-col">
                  <button
                    type="button"
                    className="btn-action small danger"
                    onClick={() => {
                      setHiddenIds((prev) => [...prev, selectedEntry.id]);
                      setSelectedId(null);
                    }}
                  >
                    <EyeOff size={12} />{' '}
                    {isEn
                      ? `Hide ${selectedEntry.side === 'center' ? '' : 'Side '}(H)`
                      : `Скрыть ${selectedEntry.side === 'center' ? '' : 'эту сторону '}(H)`}
                  </button>
                  {selectedEntry.kind === 'muscle' && selectedEntry.side !== 'center' && (
                    <button
                      type="button"
                      className="btn-action small danger"
                      onClick={() => {
                        const both = entriesRef.current
                          .filter((en) => en.baseId === selectedEntry.baseId)
                          .map((en) => en.id);
                        setHiddenIds((prev) => Array.from(new Set([...prev, ...both])));
                        setSelectedId(null);
                      }}
                    >
                      <Eye size={12} /> {isEn ? 'Hide Both' : 'Скрыть обе'}
                    </button>
                  )}
                </div>
              </div>

              <div className="fact-box green">
                <div className="fact-label">
                  {isEn ? '🟢 Structural Fact (Origin & Insertion)' : '🟢 Конструктивный факт (куда крепится)'}
                </div>
                {selectedCard.fact}
              </div>

              <div className="fact-box yellow">
                <div className="fact-label">
                  {isEn ? '🟡 How to Draw & Simplify' : '🟡 Как рисовать и упрощать форму'}
                </div>
                {selectedCard.animeRule}
              </div>

              <div className="fact-box red">
                <div className="fact-label">{isEn ? '🔴 Common Mistake' : '🔴 Частая ошибка'}</div>
                {selectedCard.pitfall}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
