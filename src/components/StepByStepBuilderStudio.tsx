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
  Layers,
  RotateCcw,
  Scissors,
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
import {
  MUSCLES_SCENE_OFFSET,
  MUSCLES_SCENE_SCALE,
  MeshSide,
  expandWorldBoxByMesh,
  fixTriangleWinding,
  splitBilateralMuscleIfClean,
} from '../three/anatomyMeshUtils';
import { skeletonMetaById } from '../data/rawSkeletonMeta';
import { muscleMetaById } from '../data/rawMusclesMeta';
import { getMuscleDistinctColor } from '../data/muscleDisassemblyData';
import { getArtistCard } from '../data/artistAnatomyCards';
import { BODY_PART_MODULES, BodyPartModuleId, BuildStep } from '../data/stepByStepModules';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedModule, getLocalizedStep } from '../i18n/stepModulesEn';

interface BuilderMeshEntry {
  id: string;
  baseId: string;
  side: MeshSide;
  mesh: THREE.Mesh;
  depthMesh?: THREE.Mesh;
  kind: 'bone' | 'muscle';
  rawName: string;
  rawGroup: string;
  rawSubgroup?: string;
  baseColor: string;
}

interface HoverInfo {
  baseId: string;
  rawName: string;
  rawGroup: string;
  kind: 'bone' | 'muscle';
  side: MeshSide;
}

function doesEntryMatchStep(entry: BuilderMeshEntry, step: BuildStep): boolean {
  if (entry.kind !== step.kind) return false;
  if (entry.kind === 'bone') {
    if (step.boneIds && step.boneIds.includes(entry.baseId)) return true;
    if (step.boneMatcher && step.boneMatcher(entry.baseId, entry.rawGroup, entry.rawSubgroup)) {
      return true;
    }
    return false;
  }
  return Boolean(step.muscleIds && step.muscleIds.includes(entry.baseId));
}

function sideTag(side: MeshSide, isEn: boolean): string {
  if (side === 'left') return isEn ? ' [L]' : ' [Лев.]';
  if (side === 'right') return isEn ? ' [R]' : ' [Прав.]';
  return '';
}

export const StepByStepBuilderStudio: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { isFullscreen, toggleFullscreen } = useViewportFullscreen();
  const { lang, isEn } = useLanguage();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasLoadError, setHasLoadError] = useState<boolean>(false);

  const [moduleId, setModuleId] = useState<BodyPartModuleId>('head_neck');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [highlightCurrent, setHighlightCurrent] = useState<boolean>(true);
  const [xrayPreviousMuscles, setXrayPreviousMuscles] = useState<boolean>(false);
  const [onlyOneSide, setOnlyOneSide] = useState<boolean>(false);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('realistic');
  const [fov, setFov] = useState<number>(38);
  const [lightAzimuth, setLightAzimuth] = useState<number>(35);
  const [lightElevation, setLightElevation] = useState<number>(42);
  const [rimLight, setRimLight] = useState<boolean>(true);

  const [hoveredInfo, setHoveredInfo] = useState<HoverInfo | null>(null);
  const [focusedMuscleId, setFocusedMuscleId] = useState<string | null>(null);
  const [hoveredChipMuscleId, setHoveredChipMuscleId] = useState<string | null>(null);
  const [clickedDetail, setClickedDetail] = useState<{
    baseId: string;
    rawName: string;
    rawGroup: string;
    kind: 'bone' | 'muscle';
    side: MeshSide;
    stepIdx: number;
  } | null>(null);
  const [entriesVersion, setEntriesVersion] = useState<number>(0);

  // Three.js refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const lightGizmoRef = useRef<THREE.Mesh | null>(null);
  const gradientTexRef = useRef<THREE.DataTexture | null>(null);

  const anatomyRootRef = useRef<THREE.Group | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const skeletonCarrierRef = useRef<THREE.Group | null>(null);
  const musclesCarrierRef = useRef<THREE.Group | null>(null);
  const depthPrepassMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const clipPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(1, 0, 0), 0));
  const entriesRef = useRef<BuilderMeshEntry[]>([]);
  const entryStepMapRef = useRef<Map<BuilderMeshEntry, number>>(new Map());
  const stepIndexRef = useRef<number>(stepIndex);
  stepIndexRef.current = stepIndex;
  const activeTimelineItemRef = useRef<HTMLButtonElement | null>(null);
  const frameDistanceRef = useRef<number>(2.5);

  const rawActiveModule = useMemo(
    () => BODY_PART_MODULES.find((m) => m.id === moduleId) || BODY_PART_MODULES[0],
    [moduleId],
  );
  const rawActiveStep = rawActiveModule.steps[Math.min(stepIndex, rawActiveModule.steps.length - 1)];
  const activeModule = useMemo(() => getLocalizedModule(rawActiveModule, lang), [rawActiveModule, lang]);
  const activeStep = useMemo(() => getLocalizedStep(rawActiveStep, lang), [rawActiveStep, lang]);

  // Initialize Three.js scene and load local GLBs once
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0f16);
    sceneRef.current = scene;

    const width = host.clientWidth || 800;
    const height = host.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.05, 100);
    camera.position.set(1.6, 0.5, 2.8);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      stencil: true,
      powerPreference: 'high-performance',
    });
    renderer.localClippingEnabled = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.14;
    controls.maxDistance = 14;
    controlsRef.current = controls;

    const grid = new THREE.GridHelper(6, 16, 0x263044, 0x181f2e);
    grid.position.y = -2.1;
    scene.add(grid);
    gridRef.current = grid;

    const hemi = new THREE.HemisphereLight(0xdce8ff, 0x1a1f2c, 0.58);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7eb, 1.85);
    scene.add(keyLight);
    scene.add(keyLight.target);
    keyLightRef.current = keyLight;

    const fillLight = new THREE.DirectionalLight(0x8bb4ff, 0.45);
    fillLight.position.set(-5, 1, -3);
    scene.add(fillLight);

    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    rim.position.set(0, 3, -6);
    scene.add(rim);
    rimLightRef.current = rim;

    const gizmoGeo = new THREE.SphereGeometry(0.05, 12, 12);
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

        muscScene.scale.setScalar(MUSCLES_SCENE_SCALE);
        muscScene.position.copy(MUSCLES_SCENE_OFFSET);

        skeletonCarrier.add(skelScene);
        musclesCarrier.add(muscScene);
        anatomyRoot.updateMatrixWorld(true);

        const entries: BuilderMeshEntry[] = [];

        const skelMeshes: THREE.Mesh[] = [];
        skelScene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) skelMeshes.push(obj);
        });

        for (const mesh of skelMeshes) {
          fixTriangleWinding(mesh.geometry);
          const id = mesh.name || mesh.parent?.name || mesh.uuid;
          const meta = skeletonMetaById[id];
          const matColor =
            mesh.material && !Array.isArray(mesh.material) && 'color' in mesh.material
              ? `#${(mesh.material as THREE.MeshStandardMaterial).color.getHexString()}`
              : '#e4d5b7';
          entries.push({
            id,
            baseId: id,
            side: 'center',
            mesh,
            kind: 'bone',
            rawName: meta?.name ?? id,
            rawGroup: meta?.group ?? 'Thorax',
            rawSubgroup: meta?.subgroup,
            baseColor: matColor,
          });
        }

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

    // Hover & Click raycasting for part identification
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let hoverRaf = false;
    let lastX = 0;
    let lastY = 0;

    const isGroupVisible = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };

    const raycastAt = (clientX: number, clientY: number): BuilderMeshEntry | null => {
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
      isDragging = true;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
      const entry = raycastAt(e.clientX, e.clientY);
      if (!entry) return;
      const sIdx = entryStepMapRef.current.get(entry) ?? -1;
      setClickedDetail({
        baseId: entry.baseId,
        rawName: entry.rawName,
        rawGroup: entry.rawGroup,
        kind: entry.kind,
        side: entry.side,
        stepIdx: sIdx,
      });
      if (entry.kind === 'muscle' && sIdx === stepIndexRef.current) {
        setFocusedMuscleId(entry.baseId);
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
        setHoveredInfo((prev) => {
          if (prev && prev.baseId === entry.baseId && prev.side === entry.side && prev.kind === entry.kind) {
            return prev;
          }
          return {
            baseId: entry.baseId,
            rawName: entry.rawName,
            rawGroup: entry.rawGroup,
            kind: entry.kind,
            side: entry.side,
          };
        });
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
      if (!disposedMats.has(depthPrepassMat)) depthPrepassMat.dispose();
      depthPrepassMatRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Keyboard navigation: Left/Right arrows step through stages cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setStepIndex((i) => Math.min(activeModule.steps.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModule.steps.length]);

  // Precompute which step introduces each mesh inside rawActiveModule
  const entryStepMap = useMemo(() => {
    const map = new Map<BuilderMeshEntry, number>();
    if (entriesVersion === 0) return map;

    for (const entry of entriesRef.current) {
      if (
        entry.kind === 'muscle' &&
        rawActiveModule.defaultSideMode === 'left' &&
        entry.side !== 'left'
      ) {
        continue;
      }
      for (let s = 0; s < rawActiveModule.steps.length; s++) {
        if (doesEntryMatchStep(entry, rawActiveModule.steps[s])) {
          map.set(entry, s);
          break;
        }
      }
    }
    return map;
  }, [rawActiveModule, entriesVersion]);

  useEffect(() => {
    entryStepMapRef.current = entryStepMap;
  }, [entryStepMap]);

  // Reset sub-muscle focus & scroll active step into view when step or module changes
  useEffect(() => {
    setFocusedMuscleId(null);
    setHoveredChipMuscleId(null);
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
  }, [moduleId, stepIndex]);

  // Apply cumulative visibility, current-step highlight, X-ray previous layer & 1-side clip
  useEffect(() => {
    const gradTex = gradientTexRef.current;
    const depthPrepassMat = depthPrepassMatRef.current;
    const clipPlane = clipPlaneRef.current;
    if (!gradTex || !depthPrepassMat || entriesRef.current.length === 0) return;

    const useOneSideClip = rawActiveModule.allowSideToggle && onlyOneSide;
    clipPlane.normal.set(1, 0, 0);
    clipPlane.constant = -(anatomyRootRef.current?.position.x ?? 0);
    depthPrepassMat.clippingPlanes = useOneSideClip ? [clipPlane] : null;
    depthPrepassMat.side = useOneSideClip ? THREE.DoubleSide : THREE.FrontSide;
    depthPrepassMat.needsUpdate = true;

    const isLastStep = stepIndex >= rawActiveModule.steps.length - 1;

    for (const entry of entriesRef.current) {
      const introducedAt = entryStepMap.get(entry);
      const isIncluded = introducedAt !== undefined && introducedAt <= stepIndex;

      if (!isIncluded) {
        entry.mesh.visible = false;
        if (entry.depthMesh) entry.depthMesh.visible = false;
        continue;
      }

      if (useOneSideClip && entry.kind === 'muscle' && entry.side === 'right') {
        entry.mesh.visible = false;
        if (entry.depthMesh) entry.depthMesh.visible = false;
        continue;
      }

      entry.mesh.visible = true;
      const isCurrent = introducedAt === stepIndex;

      if (entry.kind === 'bone') {
        if (entry.depthMesh) entry.depthMesh.visible = false;
        const boneHex = isCurrent && highlightCurrent ? '#f6e3b6' : entry.baseColor;
        const mat = makeShadedMaterial(boneHex, shadingMode, gradTex, {
          roughness: 0.62,
          gypsumHex: '#e1e5ed',
          doubleSided: false,
        });
        if (isCurrent && highlightCurrent && 'emissive' in mat) {
          (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissive = new THREE.Color(0xf59e0b);
          (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissiveIntensity = 0.25;
        }
        entry.mesh.renderOrder = 1;
        if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
        else entry.mesh.material?.dispose();
        entry.mesh.material = mat;
        continue;
      }

      // Muscle styling
      const stepDef = rawActiveModule.steps[introducedAt];
      const vividHex = stepDef.accentHex ?? getMuscleDistinctColor(entry.baseId, entry.rawGroup);
      const activeSubMuscle = hoveredChipMuscleId ?? focusedMuscleId;
      const hasSubMuscleFilter = isCurrent && activeSubMuscle !== null;
      const isFocusedSubMuscle = hasSubMuscleFilter && entry.baseId === activeSubMuscle;

      const makePrevTranslucent = xrayPreviousMuscles && !isCurrent;
      let colorHex = vividHex;
      if (!isCurrent && highlightCurrent && !isLastStep && !makePrevTranslucent) {
        colorHex = `#${new THREE.Color(vividHex).lerp(new THREE.Color('#64748b'), 0.34).getHexString()}`;
      } else if (hasSubMuscleFilter && !isFocusedSubMuscle) {
        colorHex = `#${new THREE.Color(vividHex).lerp(new THREE.Color('#475569'), 0.52).getHexString()}`;
      }

      const mat = makeShadedMaterial(colorHex, shadingMode, gradTex, {
        roughness: 0.48,
        transparent: makePrevTranslucent,
        opacity: makePrevTranslucent ? 0.3 : 1,
        gypsumHex: '#adb6c4',
        doubleSided: useOneSideClip,
      });

      if (useOneSideClip) {
        mat.clippingPlanes = [clipPlane];
        mat.clipShadows = true;
      }

      if (isCurrent && (isFocusedSubMuscle || (!hasSubMuscleFilter && highlightCurrent)) && 'emissive' in mat) {
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissive = new THREE.Color(vividHex);
        (mat as THREE.MeshStandardMaterial | THREE.MeshToonMaterial).emissiveIntensity = isFocusedSubMuscle ? 0.45 : 0.24;
      }

      if (makePrevTranslucent) {
        if (entry.depthMesh) {
          entry.depthMesh.visible = true;
          entry.depthMesh.renderOrder = 2;
        }
        entry.mesh.renderOrder = 4;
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
        entry.mesh.renderOrder = 1;
      }

      if (Array.isArray(entry.mesh.material)) entry.mesh.material.forEach((m) => m.dispose());
      else entry.mesh.material?.dispose();
      entry.mesh.material = mat;
    }
  }, [
    rawActiveModule,
    stepIndex,
    highlightCurrent,
    xrayPreviousMuscles,
    onlyOneSide,
    focusedMuscleId,
    hoveredChipMuscleId,
    shadingMode,
    entryStepMap,
  ]);

  // Reframe camera stably across the full module silhouette centered at origin (0,0,0)
  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const anatomyRoot = anatomyRootRef.current;
    const grid = gridRef.current;
    if (!camera || !controls || !anatomyRoot || !grid || entryStepMap.size === 0) return;

    anatomyRoot.position.set(0, 0, 0);
    anatomyRoot.updateMatrixWorld(true);

    const box = new THREE.Box3();
    let count = 0;
    for (const [entry] of entryStepMap.entries()) {
      expandWorldBoxByMesh(box, entry.mesh);
      count++;
    }
    if (count === 0) return;

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    anatomyRoot.position.copy(center).negate();
    anatomyRoot.updateMatrixWorld(true);
    grid.position.set(0, -size.y / 2 - 0.08, 0);
    clipPlaneRef.current.constant = -anatomyRoot.position.x;

    const maxDim = Math.max(size.x, size.y, size.z, 0.15);
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const dist = (maxDim / 2 / Math.tan(halfFov)) * 1.45;
    frameDistanceRef.current = dist;

    const origin = new THREE.Vector3(0, 0, 0);
    controls.target.copy(origin);
    setCameraToPreset(camera, origin, rawActiveModule.defaultCamera, dist);
    controls.update();
  }, [rawActiveModule, entryStepMap]);

  // Update light position and rim light
  useEffect(() => {
    const keyLight = keyLightRef.current;
    const rim = rimLightRef.current;
    const controls = controlsRef.current;
    const gizmo = lightGizmoRef.current;
    if (!keyLight || !controls || !rim || !gizmo) return;

    const target = new THREE.Vector3(0, 0, 0);
    const pos = computeKeyLightPosition(lightAzimuth, lightElevation, target, 6.5);
    keyLight.position.copy(pos);
    keyLight.target.position.copy(target);
    gizmo.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, target, 3.2));
    rim.visible = rimLight;
  }, [lightAzimuth, lightElevation, rimLight, moduleId]);

  const handleModuleSelect = (id: BodyPartModuleId) => {
    setModuleId(id);
    setStepIndex(0);
    setOnlyOneSide(false);
  };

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

  // Specific anatomy parts added on current step for swatches in Right Sidebar
  const currentStepPartBadges = useMemo(() => {
    if (activeStep.kind === 'bone') {
      const seenLabels = new Set<string>();
      const out: { id: string; label: string; rawName: string; color: string }[] = [];
      for (const [en, idx] of entryStepMap.entries()) {
        if (idx !== stepIndex) continue;
        if (en.baseId.includes('intervertebral-disc-') || en.baseId.includes('costal-cartilage')) {
          continue;
        }
        const card = getArtistCard(en.baseId, 'bone', en.rawName, en.rawGroup, lang);
        if (seenLabels.has(card.titleRu)) continue;
        seenLabels.add(card.titleRu);
        out.push({ id: en.baseId, label: card.titleRu, rawName: en.rawName, color: '#e4d5b7' });
        if (out.length >= 6) break;
      }
      return out;
    }

    return (activeStep.muscleIds || []).map((mid) => {
      const meta = muscleMetaById[mid];
      const card = getArtistCard(mid, 'muscle', meta?.name ?? mid, meta?.group ?? 'Chest', lang);
      return {
        id: mid,
        label: card.titleRu,
        rawName: meta?.name ?? mid,
        color: activeStep.accentHex ?? getMuscleDistinctColor(mid, meta?.group ?? 'Chest'),
      };
    });
  }, [activeStep, entryStepMap, stepIndex, lang]);

  const hoveredTitle = useMemo(() => {
    if (!hoveredInfo) return null;
    return getArtistCard(hoveredInfo.baseId, hoveredInfo.kind, hoveredInfo.rawName, hoveredInfo.rawGroup, lang).titleRu;
  }, [hoveredInfo, lang]);

  const clickedTitle = useMemo(() => {
    if (!clickedDetail) return null;
    return getArtistCard(clickedDetail.baseId, clickedDetail.kind, clickedDetail.rawName, clickedDetail.rawGroup, lang).titleRu;
  }, [clickedDetail, lang]);

  const totalSteps = activeModule.steps.length;
  const progressPct = Math.round(((stepIndex + 1) / totalSteps) * 100);

  return (
    <div className="studio-layout">
      {/* Left Sidebar: Isolated Part Picker, Helpers & Build Timeline */}
      <aside className="sidebar">
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Body Region (Module)' : 'Часть тела (Узел)'}</span>
            <Layers size={13} />
          </div>
          <div className="pill-grid">
            {BODY_PART_MODULES.map((rawMod) => {
              const mod = getLocalizedModule(rawMod, lang);
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`pill-btn ${moduleId === mod.id ? 'active' : ''}`}
                  onClick={() => handleModuleSelect(mod.id)}
                >
                  <span>{mod.title}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{mod.steps.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Visual Aids' : 'Наглядность при рисовании'}</span>
            <Eye size={13} />
          </div>

          <button
            type="button"
            className={`pill-btn ${highlightCurrent ? 'active' : ''}`}
            onClick={() => setHighlightCurrent((v) => !v)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={13} /> {isEn ? 'Highlight current step' : 'Подсвечивать новый этап'}
            </span>
          </button>

          <button
            type="button"
            className={`pill-btn ${xrayPreviousMuscles ? 'active' : ''}`}
            onClick={() => setXrayPreviousMuscles((v) => !v)}
          >
            <span>{isEn ? 'Past muscles X-Ray (30%)' : 'Прошлые мышцы рентгеном (30%)'}</span>
          </button>

          {activeModule.allowSideToggle && (
            <button
              type="button"
              className={`pill-btn ${onlyOneSide ? 'active' : ''}`}
              onClick={() => setOnlyOneSide((v) => !v)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Scissors size={13} /> {isEn ? '1 side (bare bone beside)' : '1 сторона (рядом голая кость)'}
              </span>
            </button>
          )}
        </div>

        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? `Build Steps (${stepIndex + 1}/${totalSteps})` : `Этапы построения (${stepIndex + 1}/${totalSteps})`}</span>
            <button
              type="button"
              className="btn-action small"
              onClick={() => setStepIndex(0)}
              title={isEn ? 'Restart at step 1 (bones)' : 'Начать с этапа 1 (кости)'}
            >
              <RotateCcw size={11} />
            </button>
          </div>

          <div className="list-scroll" style={{ maxHeight: 330 }}>
            {activeModule.steps.map((rawSt, idx) => {
              const st = getLocalizedStep(rawSt, lang);
              const isDone = idx < stepIndex;
              const isActive = idx === stepIndex;
              const firstMuscle = st.muscleIds?.[0];
              const mGroup = firstMuscle ? muscleMetaById[firstMuscle]?.group ?? 'Chest' : 'Chest';
              const dotColor =
                st.kind === 'bone'
                  ? '#e4d5b7'
                  : st.accentHex ?? (firstMuscle ? getMuscleDistinctColor(firstMuscle, mGroup) : '#60a5fa');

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
                  <span className="muscle-dot" style={{ background: dotColor }} />
                  <span className="muscle-row-name">{st.shortTitle}</span>
                  <span className={`layer-tag ${st.kind === 'bone' ? 'deep' : 'surf'}`}>
                    {st.kind === 'bone' ? (isEn ? 'Bone' : 'Кость') : isEn ? 'Muscle' : 'Мышца'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Center 3D Viewport + Stepper Bar */}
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
              {isEn ? 'Loading 3D bones & muscles...' : 'Загрузка 3D-костей и мышц...'}
            </div>
          )}
          {hasLoadError && (
            <div className="loading-banner" style={{ color: '#f87171' }}>
              {isEn
                ? 'Failed to load local 3D models (/models/skeleton.glb & muscles.glb).'
                : 'Не удалось загрузить локальные 3D-модели (/models/skeleton.glb и muscles.glb).'}
            </div>
          )}

          <div className="hud-top-overlay">
            {hoveredInfo && hoveredTitle && (
              <div className="hud-pill hover-pill">
                <span>
                  {hoveredInfo.kind === 'bone' ? '🦴 ' : '💪 '}
                  <strong>{hoveredTitle}</strong>
                  {sideTag(hoveredInfo.side, isEn)}
                </span>
              </div>
            )}

            <div className="hud-pill solo-pill" style={{ borderColor: 'rgba(96, 165, 250, 0.45)', color: '#e0f2fe' }}>
              <span>
                {activeModule.title} • {isEn ? `Step ${stepIndex + 1} of ${totalSteps}` : `Шаг ${stepIndex + 1} из ${totalSteps}`}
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
                  <div className="stepper-progress-fill" style={{ width: `${progressPct}%` }} />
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

      {/* Right Sidebar: Rich Artist Step Card */}
      <aside className="sidebar-right">
        <div className="panel-section">
          <div className="section-title">
            <span>
              {activeStep.kind === 'bone'
                ? isEn
                  ? '🦴 Foundation: Bones'
                  : '🦴 Фундамент: Кости'
                : isEn
                  ? '💪 Layering: Muscle'
                  : '💪 Наращивание: Мышца'}
            </span>
            <span className={`layer-tag ${activeStep.kind === 'bone' ? 'deep' : 'surf'}`}>
              {isEn ? `Step ${stepIndex + 1}/${totalSteps}` : `Этап ${stepIndex + 1}/${totalSteps}`}
            </span>
          </div>

          <div>
            <h2 style={{ margin: '2px 0 3px', fontSize: 16 }}>{activeStep.titleRu}</h2>
            <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{activeStep.latinOrEn}</div>
          </div>

          {activeStep.recommendedCamera && (
            <button
              type="button"
              className="btn-action small primary"
              onClick={() => handleCameraPreset(activeStep.recommendedCamera!)}
            >
              <Camera size={13} /> {isEn ? 'Rotate to best angle for this step' : 'Повернуть к лучшему ракурсу для этого шага'}
            </button>
          )}

          {clickedDetail && clickedTitle && (
            <div className="clicked-detail-bar">
              <span>
                {clickedDetail.kind === 'bone' ? '🦴 ' : '💪 '}
                <strong>{clickedTitle}</strong>
                {sideTag(clickedDetail.side, isEn)}
              </span>
              {clickedDetail.stepIdx >= 0 && clickedDetail.stepIdx !== stepIndex && (
                <button
                  type="button"
                  className="btn-action small"
                  onClick={() => setStepIndex(clickedDetail.stepIdx)}
                >
                  {isEn ? `Go to step ${clickedDetail.stepIdx + 1}` : `К этапу ${clickedDetail.stepIdx + 1}`}
                </button>
              )}
            </div>
          )}

          {currentStepPartBadges.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {activeStep.kind === 'muscle' && currentStepPartBadges.length > 1 && (
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {isEn ? 'Click or hover a muscle to highlight it alone in 3D:' : 'Кликни или наведи на мышцу, чтобы подсветить её одну в 3D:'}
                </div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {currentStepPartBadges.map((item) =>
                  activeStep.kind === 'muscle' ? (
                    <button
                      key={item.id}
                      type="button"
                      title={item.rawName}
                      className={`step-part-chip ${focusedMuscleId === item.id ? 'active' : ''}`}
                      onMouseEnter={() => setHoveredChipMuscleId(item.id)}
                      onMouseLeave={() => setHoveredChipMuscleId(null)}
                      onClick={() => setFocusedMuscleId((prev) => (prev === item.id ? null : item.id))}
                    >
                      <span className="muscle-dot" style={{ background: item.color }} />
                      <span>{item.label}</span>
                    </button>
                  ) : (
                    <span key={item.id} title={item.rawName} className="step-part-chip">
                      <span className="muscle-dot" style={{ background: item.color }} />
                      <span>{item.label}</span>
                    </span>
                  ),
                )}
              </div>
            </div>
          )}

          <div className="fact-box green">
            <div className="fact-label">{isEn ? '🟢 Origin & Insertion' : '🟢 Откуда и куда крепится'}</div>
            {activeStep.attachment}
          </div>

          <div className="fact-box purple">
            <div className="fact-label">{isEn ? '🟣 Function' : '🟣 Что делает (функция)'}</div>
            {activeStep.functionDesc}
          </div>

          <div className="fact-box yellow">
            <div className="fact-label">{isEn ? '🟡 How to Draw This Step' : '🟡 Как рисовать на этом этапе'}</div>
            {activeStep.howToDraw}
          </div>

          <div className="fact-box red">
            <div className="fact-label">{isEn ? '🔴 Watch Out (Common Pitfall)' : '🔴 На что смотреть (частая ошибка)'}</div>
            {activeStep.watchOut}
          </div>
        </div>
      </aside>
    </div>
  );
};
