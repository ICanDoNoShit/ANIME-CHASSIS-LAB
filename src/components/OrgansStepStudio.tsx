import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  HeartPulse,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { StudioToolbar } from './StudioToolbar';
import { useViewportFullscreen } from '../hooks/useViewportFullscreen';
import {
  CameraPresetKey,
  ShadingMode,
  applyCameraFovWithDistanceCompensation,
  computeKeyLightPosition,
  createToonGradient,
  makeShadedMaterial,
  setCameraToPreset,
} from '../three/toonMaterials';
import { expandWorldBoxByMesh, fixTriangleWinding } from '../three/anatomyMeshUtils';
import { skeletonMetaById } from '../data/rawSkeletonMeta';
import {
  ORGAN_BUILD_STEPS,
  ORGAN_MODEL_SPECS,
  ORGAN_PART_INFO,
  ORGAN_TORSO_MUSCLE_IDS,
  OrganModelKey,
  SKEL_CENTER_MM,
  SKEL_SCALE,
} from '../data/organsStepData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedOrganStep, getOrganPartTitle } from '../i18n/organsEn';

type BoneVisibilityMode = 'full' | 'xray' | 'hidden';

interface OrganMeshEntry {
  kind: 'bone' | 'organ' | 'muscle_ghost';
  mesh: THREE.Mesh;
  modelKey: OrganModelKey | 'skeleton' | 'muscles';
  meshName: string;
  rawName: string;
  latin: string;
  baseColor: string;
  introducedAt: number; // >=0 for bone/organ steps, -1 for optional muscle ghost
  baseLocalPos: THREE.Vector3;
  explodeDirWorld: THREE.Vector3;
}

interface HoverInfo {
  meshName: string;
  rawName: string;
  kind: 'bone' | 'organ' | 'muscle_ghost';
}

function isTorsoSkeletonId(id: string, group: string): boolean {
  if (group === 'Thorax' || group === 'Pelvis' || group === 'Vertebral column') return true;
  return (
    id === 'left-clavicle' ||
    id === 'right-clavicle' ||
    id === 'left-scapula' ||
    id === 'right-scapula' ||
    id === 'sacrum'
  );
}

export const OrgansStepStudio: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { isFullscreen, toggleFullscreen } = useViewportFullscreen();
  const { lang, isEn } = useLanguage();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasLoadError, setHasLoadError] = useState<boolean>(false);

  const [stepIndex, setStepIndex] = useState<number>(0);
  const [boneMode, setBoneMode] = useState<BoneVisibilityMode>('xray');
  const [showMuscleGhost, setShowMuscleGhost] = useState<boolean>(false);
  const [highlightCurrent, setHighlightCurrent] = useState<boolean>(true);
  const [xrayPrevOrgans, setXrayPrevOrgans] = useState<boolean>(false);
  const [explodePercent, setExplodePercent] = useState<number>(0);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('realistic');
  const [fov, setFov] = useState<number>(38);
  const [lightAzimuth, setLightAzimuth] = useState<number>(32);
  const [lightElevation, setLightElevation] = useState<number>(36);
  const [rimLight, setRimLight] = useState<boolean>(true);

  const [hoveredInfo, setHoveredInfo] = useState<HoverInfo | null>(null);
  const [focusedMeshName, setFocusedMeshName] = useState<string | null>(null);
  const [hoveredChipMesh, setHoveredChipMesh] = useState<string | null>(null);
  const [clickedDetail, setClickedDetail] = useState<{
    meshName: string;
    rawName: string;
    kind: 'bone' | 'organ' | 'muscle_ghost';
    latin: string;
    stepIdx: number;
  } | null>(null);
  const [entriesVersion, setEntriesVersion] = useState<number>(0);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const lightGizmoRef = useRef<THREE.Mesh | null>(null);
  const gradientTexRef = useRef<THREE.DataTexture | null>(null);
  const anatomyRootRef = useRef<THREE.Group | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const entriesRef = useRef<OrganMeshEntry[]>([]);
  const stepIndexRef = useRef<number>(0);
  stepIndexRef.current = stepIndex;
  const activeTimelineItemRef = useRef<HTMLButtonElement | null>(null);
  const frameDistanceRef = useRef<number>(2.5);

  const rawActiveStep = ORGAN_BUILD_STEPS[Math.min(stepIndex, ORGAN_BUILD_STEPS.length - 1)];
  const activeStep = useMemo(() => getLocalizedOrganStep(rawActiveStep, lang), [rawActiveStep, lang]);

  // Reset sub-focus when step changes
  useEffect(() => {
    setFocusedMeshName(null);
    setHoveredChipMesh(null);
    setClickedDetail(null);
    const item = activeTimelineItemRef.current;
    if (item && window.innerWidth > 960) {
      const scrollParent = item.closest('.side-panel') as HTMLElement | null;
      if (scrollParent && scrollParent.scrollHeight > scrollParent.clientHeight) {
        const parentRect = scrollParent.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top < parentRect.top) {
          scrollParent.scrollTop += itemRect.top - parentRect.top - 8;
        } else if (itemRect.bottom > parentRect.bottom) {
          scrollParent.scrollTop += itemRect.bottom - parentRect.bottom + 8;
        }
      }
    }
  }, [stepIndex]);

  // Initialize Three.js viewport and load Skeleton + Muscle Ghost + 8 Organ GLBs
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0f16);

    const width = host.clientWidth || 800;
    const height = host.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.04, 80);
    camera.position.set(1.5, 0.4, 2.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.25;
    controls.maxDistance = 12;
    controlsRef.current = controls;

    const grid = new THREE.GridHelper(4.5, 16, 0x263044, 0x181f2e);
    scene.add(grid);
    gridRef.current = grid;

    scene.add(new THREE.HemisphereLight(0xdce8ff, 0x1a1f2c, 0.62));

    const keyLight = new THREE.DirectionalLight(0xfff7eb, 1.85);
    scene.add(keyLight);
    scene.add(keyLight.target);
    keyLightRef.current = keyLight;

    const fill = new THREE.DirectionalLight(0x8bb4ff, 0.44);
    fill.position.set(-5, 1, -3);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    rim.position.set(0, 3, -6);
    scene.add(rim);
    rimLightRef.current = rim;

    const gizmo = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.65 }),
    );
    scene.add(gizmo);
    lightGizmoRef.current = gizmo;

    const gradTex = createToonGradient(3);
    gradientTexRef.current = gradTex;

    const anatomyRoot = new THREE.Group();
    scene.add(anatomyRoot);
    anatomyRootRef.current = anatomyRoot;

    // Lookup table from (modelKey, meshName) -> stepIndex + explodeDir
    const stepLookup = new Map<string, { idx: number; explodeDir: [number, number, number] }>();
    ORGAN_BUILD_STEPS.forEach((st, idx) => {
      st.parts?.forEach((pr) => {
        stepLookup.set(`${pr.model}::${pr.mesh}`, { idx, explodeDir: st.explodeDir });
      });
    });

    const loader = new GLTFLoader();
    let disposed = false;

    const organKeys = Object.keys(ORGAN_MODEL_SPECS) as OrganModelKey[];

    Promise.all([
      loader.loadAsync('./models/skeleton.glb'),
      loader.loadAsync('./models/muscles.glb'),
      ...organKeys.map((k) => loader.loadAsync(ORGAN_MODEL_SPECS[k].url)),
    ])
      .then(([skelGltf, muscGltf, ...organGltfs]) => {
        if (disposed) return;

        const entries: OrganMeshEntry[] = [];
        const torsoBox = new THREE.Box3();

        // 1. Torso Skeleton (base reference space)
        const skelScene = skelGltf.scene;
        anatomyRoot.add(skelScene);
        skelScene.updateMatrixWorld(true);
        skelScene.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const id = obj.name || obj.parent?.name || obj.uuid;
          const meta = skeletonMetaById[id];
          const grp = meta?.group ?? '';
          if (!isTorsoSkeletonId(id, grp)) {
            obj.visible = false;
            return;
          }
          fixTriangleWinding(obj.geometry);
          expandWorldBoxByMesh(torsoBox, obj);
          entries.push({
            kind: 'bone',
            mesh: obj,
            modelKey: 'skeleton',
            meshName: id,
            rawName: meta?.name ?? id,
            latin: meta?.name ?? id,
            baseColor: '#e4d5b7',
            introducedAt: 0,
            baseLocalPos: obj.position.clone(),
            explodeDirWorld: new THREE.Vector3(0, 0, 0),
          });
        });

        // 2. Translucent Torso Muscle Ghost (Abs / Obliques / Pecs / Lats)
        const muscScene = muscGltf.scene;
        muscScene.scale.setScalar(0.625);
        muscScene.position.set(0, -0.02, 0.01);
        anatomyRoot.add(muscScene);
        muscScene.updateMatrixWorld(true);
        const ghostSet = new Set(ORGAN_TORSO_MUSCLE_IDS);
        muscScene.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const id = obj.name || obj.parent?.name || obj.uuid;
          if (!ghostSet.has(id)) {
            obj.visible = false;
            return;
          }
          fixTriangleWinding(obj.geometry);
          entries.push({
            kind: 'muscle_ghost',
            mesh: obj,
            modelKey: 'muscles',
            meshName: id,
            rawName: id,
            latin: id,
            baseColor: '#b95c50',
            introducedAt: -1,
            baseLocalPos: obj.position.clone(),
            explodeDirWorld: new THREE.Vector3(0, 0, 0),
          });
        });

        // 3. All 8 BodyParts3D Organ GLBs aligned exactly into skeleton.glb mm coordinate space
        organKeys.forEach((oKey, i) => {
          const spec = ORGAN_MODEL_SPECS[oKey];
          const oScene = organGltfs[i].scene;
          const relScale = SKEL_SCALE / spec.scale;
          oScene.scale.setScalar(relScale);
          oScene.position.set(
            (spec.centerMm[0] - SKEL_CENTER_MM[0]) * SKEL_SCALE,
            (spec.centerMm[2] - SKEL_CENTER_MM[2]) * SKEL_SCALE,
            -(spec.centerMm[1] - SKEL_CENTER_MM[1]) * SKEL_SCALE,
          );
          anatomyRoot.add(oScene);
          oScene.updateMatrixWorld(true);

          oScene.traverse((obj) => {
            if (!(obj instanceof THREE.Mesh)) return;
            const mName = obj.name || obj.parent?.name || obj.uuid;
            const match = stepLookup.get(`${oKey}::${mName}`);
            if (!match) {
              obj.visible = false;
              return;
            }
            fixTriangleWinding(obj.geometry);
            const info = ORGAN_PART_INFO[mName];
            entries.push({
              kind: 'organ',
              mesh: obj,
              modelKey: oKey,
              meshName: mName,
              rawName: mName,
              latin: info?.latin ?? mName,
              baseColor: info?.colorHex ?? ORGAN_BUILD_STEPS[match.idx].accentHex,
              introducedAt: match.idx,
              baseLocalPos: obj.position.clone(),
              // Divide explode displacement by relScale because obj lives inside oScene scaled by relScale
              explodeDirWorld: new THREE.Vector3(...match.explodeDir).divideScalar(relScale),
            });
          });
        });

        // Center torso + organs assembly cleanly at world origin (0, 0, 0)
        const center = torsoBox.getCenter(new THREE.Vector3());
        const size = torsoBox.getSize(new THREE.Vector3());
        anatomyRoot.position.copy(center).negate();
        anatomyRoot.updateMatrixWorld(true);
        grid.position.set(0, -size.y / 2 - 0.08, 0);

        const maxDim = Math.max(size.x, size.y, size.z, 0.5);
        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const dist = (maxDim / 2 / Math.tan(halfFov)) * 1.48;
        frameDistanceRef.current = dist;

        const origin = new THREE.Vector3(0, 0, 0);
        controls.target.copy(origin);
        setCameraToPreset(camera, origin, 'threeQuarter', dist);
        controls.update();

        entriesRef.current = entries;
        setEntriesVersion((v) => v + 1);
        setIsLoading(false);
      })
      .catch((err) => {
        if (disposed) return;
        console.error('Failed to load organ GLBs:', err);
        setHasLoadError(true);
        setIsLoading(false);
      });

    // Hover & Click raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let hoverRaf = false;
    let lastX = 0;
    let lastY = 0;

    const raycastAt = (clientX: number, clientY: number): OrganMeshEntry | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const pickable = entriesRef.current.filter((en) => en.mesh.visible && en.kind !== 'muscle_ghost');
      const hits = raycaster.intersectObjects(pickable.map((en) => en.mesh), false);
      if (hits.length === 0) return null;
      const hitObj = hits[0].object as THREE.Mesh;
      return pickable.find((en) => en.mesh === hitObj) ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      isDragging = true;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
      const entry = raycastAt(e.clientX, e.clientY);
      if (!entry) return;
      setClickedDetail({
        meshName: entry.meshName,
        rawName: entry.rawName,
        kind: entry.kind,
        latin: entry.latin,
        stepIdx: entry.introducedAt,
      });
      if (entry.kind === 'organ' && entry.introducedAt === stepIndexRef.current) {
        setFocusedMeshName(entry.meshName);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (isDragging || hoverRaf || entriesRef.current.length === 0) return;
      hoverRaf = true;
      requestAnimationFrame(() => {
        hoverRaf = false;
        if (disposed || isDragging) return;
        const entry = raycastAt(lastX, lastY);
        if (!entry) {
          setHoveredInfo((prev) => (prev === null ? null : null));
          return;
        }
        setHoveredInfo((prev) =>
          prev && prev.meshName === entry.meshName ? prev : { meshName: entry.meshName, rawName: entry.rawName, kind: entry.kind },
        );
      });
    };

    const onPointerLeave = () => {
      isDragging = false;
      setHoveredInfo(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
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
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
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
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Keyboard stepping (Left / Right / Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setStepIndex((i) => Math.min(ORGAN_BUILD_STEPS.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Apply cumulative visibility, bone X-ray, muscle contour ghost, explode offset & shading
  useEffect(() => {
    const gradTex = gradientTexRef.current;
    if (!gradTex || entriesRef.current.length === 0) return;

    const explodeScale = (explodePercent / 100) * 0.45;
    const activeSubMesh = hoveredChipMesh ?? focusedMeshName;
    const isLastStep = stepIndex >= ORGAN_BUILD_STEPS.length - 1;

    for (const entry of entriesRef.current) {
      if (entry.kind === 'muscle_ghost') {
        entry.mesh.visible = showMuscleGhost;
        if (showMuscleGhost) {
          const mat = makeShadedMaterial(entry.baseColor, shadingMode, gradTex, {
            transparent: true,
            opacity: 0.2,
            doubleSided: false,
            gypsumHex: '#94a3b8',
          });
          mat.depthWrite = false;
          entry.mesh.renderOrder = 8;
          if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
          else entry.mesh.material?.dispose();
          entry.mesh.material = mat;
        }
        continue;
      }

      if (entry.kind === 'bone') {
        if (stepIndex > 0 && boneMode === 'hidden') {
          entry.mesh.visible = false;
          continue;
        }
        entry.mesh.visible = true;
        const isBoneXray = stepIndex > 0 && boneMode === 'xray';
        const isCurrentBone = stepIndex === 0 && highlightCurrent;
        const mat = makeShadedMaterial(isCurrentBone ? '#f6e3b6' : entry.baseColor, shadingMode, gradTex, {
          roughness: 0.62,
          transparent: isBoneXray,
          opacity: isBoneXray ? 0.22 : 1,
          gypsumHex: '#d5dde8',
        });
        mat.depthWrite = !isBoneXray;
        if (isCurrentBone && 'emissive' in mat) {
          (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissive = new THREE.Color(0xf59e0b);
          (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissiveIntensity = 0.22;
        }
        entry.mesh.renderOrder = isBoneXray ? 2 : 1;
        if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
        else entry.mesh.material?.dispose();
        entry.mesh.material = mat;
        continue;
      }

      // Organ meshes
      const isIncluded = entry.introducedAt <= stepIndex;
      if (!isIncluded) {
        entry.mesh.visible = false;
        continue;
      }
      entry.mesh.visible = true;
      entry.mesh.position.copy(entry.baseLocalPos).addScaledVector(entry.explodeDirWorld, explodeScale);

      const isCurrent = entry.introducedAt === stepIndex;
      const hasSubFilter = isCurrent && activeSubMesh !== null;
      const isFocusedSub = hasSubFilter && entry.meshName === activeSubMesh;
      const makePrevTranslucent = xrayPrevOrgans && !isCurrent;

      let colorHex = entry.baseColor;
      if (!isCurrent && highlightCurrent && !isLastStep && !makePrevTranslucent) {
        colorHex = `#${new THREE.Color(entry.baseColor).lerp(new THREE.Color('#64748b'), 0.28).getHexString()}`;
      } else if (hasSubFilter && !isFocusedSub) {
        colorHex = `#${new THREE.Color(entry.baseColor).lerp(new THREE.Color('#475569'), 0.52).getHexString()}`;
      }

      const mat = makeShadedMaterial(colorHex, shadingMode, gradTex, {
        roughness: 0.44,
        transparent: makePrevTranslucent,
        opacity: makePrevTranslucent ? 0.25 : 1,
        gypsumHex: '#cbd5e1',
      });
      mat.depthWrite = !makePrevTranslucent;

      if (isCurrent && (isFocusedSub || (!hasSubFilter && highlightCurrent)) && 'emissive' in mat) {
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissive = new THREE.Color(entry.baseColor);
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissiveIntensity = isFocusedSub ? 0.45 : 0.24;
      }

      entry.mesh.renderOrder = makePrevTranslucent ? 5 : 3;
      if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
      else entry.mesh.material?.dispose();
      entry.mesh.material = mat;
    }
  }, [
    entriesVersion,
    stepIndex,
    boneMode,
    showMuscleGhost,
    highlightCurrent,
    xrayPrevOrgans,
    explodePercent,
    focusedMeshName,
    hoveredChipMesh,
    shadingMode,
  ]);

  // Lighting
  useEffect(() => {
    const keyLight = keyLightRef.current;
    const rim = rimLightRef.current;
    const gizmo = lightGizmoRef.current;
    if (!keyLight || !rim || !gizmo) return;
    const origin = new THREE.Vector3(0, 0, 0);
    keyLight.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, origin, 6.5));
    keyLight.target.position.copy(origin);
    gizmo.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, origin, 2.8));
    rim.visible = rimLight;
  }, [lightAzimuth, lightElevation, rimLight]);

  const handleFovChange = (newFov: number) => {
    setFov(newFov);
    if (cameraRef.current && controlsRef.current) {
      applyCameraFovWithDistanceCompensation(cameraRef.current, controlsRef.current.target, newFov);
      controlsRef.current.update();
    }
  };

  const handleCameraPreset = (preset: CameraPresetKey) => {
    if (!cameraRef.current || !controlsRef.current) return;
    controlsRef.current.target.set(0, 0, 0);
    setCameraToPreset(cameraRef.current, controlsRef.current.target, preset, frameDistanceRef.current);
    controlsRef.current.update();
  };

  const currentStepBadges = useMemo(() => {
    if (!activeStep.parts || activeStep.parts.length === 0) return [];
    const seen = new Set<string>();
    const out: Array<{ mesh: string; label: string; color: string }> = [];
    for (const p of activeStep.parts) {
      const info = ORGAN_PART_INFO[p.mesh];
      const label = getOrganPartTitle(p.mesh, lang);
      if (seen.has(label)) continue;
      seen.add(label);
      out.push({ mesh: p.mesh, label, color: info?.colorHex ?? activeStep.accentHex });
    }
    return out;
  }, [activeStep, lang]);

  const resolvePartLabel = (meshName: string, rawName: string, kind: 'bone' | 'organ' | 'muscle_ghost'): string => {
    if (kind === 'organ') return getOrganPartTitle(meshName, lang);
    if (kind === 'bone') return isEn ? rawName : rawName;
    return isEn ? 'Torso Muscle Contour' : 'Контур мышц торса';
  };

  const totalSteps = ORGAN_BUILD_STEPS.length;

  return (
    <div className="studio-layout">
      {/* Left Sidebar: Layer Visibility + Timeline */}
      <aside className="sidebar">
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Layer Visibility' : 'Видимость слоёв'}</span>
            <Eye size={13} />
          </div>

          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>
            {isEn ? 'Ribcage, Spine & Pelvis:' : 'Рёбра, позвоночник и таз:'}
          </div>
          <div className="btn-group" style={{ width: '100%', justifyContent: 'space-between' }}>
            {(
              [
                ['full', isEn ? 'Solid' : 'Полные'],
                ['xray', isEn ? 'X-Ray 22%' : 'Рентген 22%'],
                ['hidden', isEn ? 'Hide' : 'Скрыть'],
              ] as [BoneVisibilityMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                className={`btn-chip ${boneMode === m ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setBoneMode(m)}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`pill-btn ${showMuscleGhost ? 'active' : ''}`}
            onClick={() => setShowMuscleGhost((v) => !v)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Layers size={13} /> {isEn ? 'Abs & Chest Ghost (20%)' : 'Контур пресса и груди (20%)'}
            </span>
          </button>

          <button
            type="button"
            className={`pill-btn ${highlightCurrent ? 'active' : ''}`}
            onClick={() => setHighlightCurrent((v) => !v)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={13} /> {isEn ? 'Highlight current layer' : 'Подсвечивать новый этап'}
            </span>
          </button>

          <button
            type="button"
            className={`pill-btn ${xrayPrevOrgans ? 'active' : ''}`}
            onClick={() => setXrayPrevOrgans((v) => !v)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Eye size={13} /> {isEn ? 'Past organs X-Ray' : 'Прошлые органы рентгеном'}
            </span>
          </button>

          <div className="slider-row" style={{ marginTop: 4 }}>
            <div className="slider-head">
              <span>{isEn ? 'Exploded Depth Offset' : 'Разлёт органов в глубину'}</span>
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
        </div>

        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? `Organ Build (${stepIndex + 1}/${totalSteps})` : `Сборка органов (${stepIndex + 1}/${totalSteps})`}</span>
            <button
              type="button"
              className="btn-action small"
              onClick={() => setStepIndex(0)}
              title={isEn ? 'Restart from skeleton (Step 1)' : 'Начать со скелета (этап 1)'}
            >
              <RotateCcw size={11} />
            </button>
          </div>

          <div className="list-scroll" style={{ maxHeight: 420 }}>
            {ORGAN_BUILD_STEPS.map((rawSt, idx) => {
              const st = getLocalizedOrganStep(rawSt, lang);
              const isDone = idx < stepIndex;
              const isActive = idx === stepIndex;
              return (
                <button
                  key={st.id}
                  ref={isActive ? activeTimelineItemRef : undefined}
                  type="button"
                  className={`step-timeline-item ${isActive ? 'active' : isDone ? 'done' : ''}`}
                  onClick={() => setStepIndex(idx)}
                >
                  <span className="step-index-badge">
                    {isDone ? <Check size={11} /> : idx + 1}
                  </span>
                  <span className="muscle-dot" style={{ background: st.accentHex }} />
                  <span className="muscle-row-name">{st.shortTitle}</span>
                  <span className={`layer-tag ${st.kind === 'bone' ? 'deep' : 'surf'}`}>
                    {st.kind === 'bone' ? (isEn ? 'Bone' : 'Кость') : isEn ? 'Organ' : 'Орган'}
                  </span>
                </button>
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
              {isEn ? 'Loading 3D organs & torso frame...' : 'Загрузка 3D-органов и каркаса торса...'}
            </div>
          )}
          {hasLoadError && (
            <div className="loading-banner" style={{ color: '#f87171' }}>
              {isEn
                ? 'Failed to load 3D organ models (/models/organs/*.glb).'
                : 'Не удалось загрузить 3D-модели органов (/models/organs/*.glb).'}
            </div>
          )}

          <div className="hud-top-overlay">
            {hoveredInfo && (
              <div className="hud-pill hover-pill">
                <span>
                  {hoveredInfo.kind === 'bone' ? '🦴 ' : '🫀 '}
                  <strong>{resolvePartLabel(hoveredInfo.meshName, hoveredInfo.rawName, hoveredInfo.kind)}</strong>
                </span>
              </div>
            )}

            <div className="hud-pill solo-pill" style={{ borderColor: 'rgba(96, 165, 250, 0.45)', color: '#e0f2fe' }}>
              <HeartPulse size={13} color="#fb7185" />
              <span>
                {isEn
                  ? `Torso Organs (Inside-Out) • Step ${stepIndex + 1} of ${totalSteps}`
                  : `Органы торса (изнутри наружу) • Шаг ${stepIndex + 1} из ${totalSteps}`}
              </span>
            </div>
          </div>

          <div className="hud-overlay" style={{ alignItems: 'center' }}>
            <div className="stepper-bar">
              <button
                type="button"
                className="btn-action small"
                disabled={stepIndex <= 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={14} /> {isEn ? 'Back' : 'Назад'}
              </button>

              <div className="stepper-progress-wrap">
                <div className="stepper-progress-label">
                  <span>{activeStep.shortTitle}</span>
                  <span>
                    {stepIndex + 1} / {totalSteps}
                  </span>
                </div>
                <div className="stepper-progress-track">
                  <div
                    className="stepper-progress-fill"
                    style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn-action small primary"
                disabled={stepIndex >= totalSteps - 1}
                onClick={() => setStepIndex((i) => Math.min(totalSteps - 1, i + 1))}
              >
                {isEn ? 'Next' : 'Далее'} <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar: Educational Cards for the Current Organ Layer */}
      <aside className="sidebar-right">
        <div className="panel-section">
          <div className="section-title">
            <span>
              {activeStep.kind === 'bone'
                ? isEn
                  ? '🦴 Support: Skeleton'
                  : '🦴 Опора: Скелет'
                : isEn
                  ? '🫀 Visceral Layer'
                  : '🫀 Глубинный слой'}
            </span>
            <span style={{ color: 'var(--accent)' }}>
              {isEn ? `Step ${stepIndex + 1}/${totalSteps}` : `Этап ${stepIndex + 1}/${totalSteps}`}
            </span>
          </div>

          {clickedDetail && (
            <div className="clicked-detail-bar">
              <div>
                <strong>{isEn ? 'Selected:' : 'На модели:'}</strong>{' '}
                {resolvePartLabel(clickedDetail.meshName, clickedDetail.rawName, clickedDetail.kind)}
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{clickedDetail.latin}</div>
              </div>
              {clickedDetail.stepIdx >= 0 && clickedDetail.stepIdx !== stepIndex && (
                <button
                  type="button"
                  className="btn-action small"
                  onClick={() => setStepIndex(clickedDetail.stepIdx)}
                >
                  {isEn ? `Go to step ${clickedDetail.stepIdx + 1}` : `К шагу ${clickedDetail.stepIdx + 1}`}
                </button>
              )}
            </div>
          )}

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3, lineHeight: 1.3 }}>
              {activeStep.titleRu}
            </h3>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {activeStep.latinOrEn}
            </div>
          </div>

          {activeStep.recommendedCamera && (
            <button
              type="button"
              className="btn-action small"
              onClick={() => handleCameraPreset(activeStep.recommendedCamera!)}
            >
              <Camera size={12} /> {isEn ? 'Rotate to best angle for this layer' : 'Повернуть к лучшему ракурсу для этого слоя'}
            </button>
          )}

          {currentStepBadges.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {currentStepBadges.length > 1 && (
                <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{isEn ? 'Click or hover to isolate one organ:' : 'Кликни или наведи, чтобы подсветить один орган:'}</span>
                  {focusedMeshName && (
                    <button
                      type="button"
                      className="btn-action small"
                      style={{ padding: '2px 6px', fontSize: 10.5 }}
                      onClick={() => setFocusedMeshName(null)}
                    >
                      {isEn ? 'All' : 'Все'}
                    </button>
                  )}
                </div>
              )}
              {currentStepBadges.map((b) => {
                const isSelected = focusedMeshName === b.mesh;
                return (
                  <button
                    key={b.mesh}
                    type="button"
                    className={`step-part-chip ${isSelected ? 'active' : ''}`}
                    onClick={() => setFocusedMeshName((prev) => (prev === b.mesh ? null : b.mesh))}
                    onMouseEnter={() => setHoveredChipMesh(b.mesh)}
                    onMouseLeave={() => setHoveredChipMesh(null)}
                  >
                    <span className="muscle-dot" style={{ background: b.color }} />
                    <span>{b.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="info-card attach">
            <h4>{isEn ? '🟢 Position & Attachment' : '🟢 Где лежит и к чему крепится'}</h4>
            <p>{activeStep.attachment}</p>
          </div>

          <div className="info-card func">
            <h4>{isEn ? '🟣 Function' : '🟣 Что делает (функция)'}</h4>
            <p>{activeStep.functionDesc}</p>
          </div>

          <div className="info-card draw">
            <h4>{isEn ? '🟡 Surface Projection & Landmarks' : '🟡 Проекция на тело (ориентиры)'}</h4>
            <p>{activeStep.projection}</p>
          </div>

          <div className="info-card pitfall">
            <h4>{isEn ? '🔴 Wound & Trauma Note' : '🔴 Для реализма ранений / рисунка'}</h4>
            <p>{activeStep.woundNote}</p>
          </div>
        </div>
      </aside>
    </div>
  );
};
