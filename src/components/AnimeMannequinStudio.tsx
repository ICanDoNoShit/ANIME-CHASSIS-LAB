import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import {
  RotateCcw,
  FlipHorizontal,
  Upload,
  UserCheck,
  Undo2,
  Redo2,
  Eye,
  EyeOff,
  ArrowDownToLine,
  Move,
  RotateCw,
  Copy,
  Plus,
  Trash2,
  RefreshCw,
  Download,
  FolderOpen,
  Hand,
  Lock,
  Unlock,
} from 'lucide-react';
import { StudioToolbar } from './StudioToolbar';
import {
  CameraPresetKey,
  ShadingMode,
  applyCameraFovWithDistanceCompensation,
  computeKeyLightPosition,
  createToonGradient,
  setCameraToPreset,
} from '../three/toonMaterials';
import { useViewportFullscreen } from '../hooks/useViewportFullscreen';
import { DEFAULT_POSE, POSE_PRESETS, PoseState } from '../three/buildAnimeRig';
import {
  FingerCurlState,
  HAND_GESTURE_PRESETS,
  VrmRigResult,
  loadVrmMannequin,
} from '../three/vrmRigAdapter';
import {
  EDITABLE_JOINTS,
  EditableJointId,
  FingerNameKey,
  JOINT_META_BY_ID,
  PoseSnapshot,
  getJointLabel,
  getJointShort,
} from '../three/poseEditorTypes';
import { useLanguage } from '../i18n/LanguageContext';

type ModelPresetId = 'vrm_male' | 'vrm_female';
type ModelSource = ModelPresetId | 'custom';
type ManipMode = 'fk' | 'ik';
type CameraFocusTarget = 'body' | 'head' | 'leftHand' | 'rightHand' | 'foot';

interface ModelPresetSpec {
  id: ModelPresetId;
  url: string;
  labelEn: string;
  labelRu: string;
  badgeEn: string;
  badgeRu: string;
  descEn: string;
  descRu: string;
}

const MODEL_PRESETS: ModelPresetSpec[] = [
  {
    id: 'vrm_male',
    url: './models/mannequin-male.vrm',
    labelEn: 'Male Mannequin (VRoid)',
    labelRu: 'Мужской манекен (VRoid)',
    badgeEn: 'Male',
    badgeRu: 'Муж.',
    descEn: 'Clean male VRoid mannequin with full 54-bone body & finger rig.',
    descRu: 'Чистый мужской VRoid-манекен с полным ригом тела и пальцев (54 кости).',
  },
  {
    id: 'vrm_female',
    url: './models/mannequin-female.vrm',
    labelEn: 'Female Mannequin (VRoid)',
    labelRu: 'Женский манекен (VRoid)',
    badgeEn: 'Female',
    badgeRu: 'Жен.',
    descEn: 'Clean female VRoid mannequin with full 54-bone body & finger rig.',
    descRu: 'Чистый женский VRoid-манекен с полным ригом тела и пальцев (54 кости).',
  },
];

interface SavedCustomPose {
  id: string;
  name: string;
  createdAt: number;
  snapshot: PoseSnapshot;
}

const MAX_UNDO = 40;
const CUSTOM_POSES_STORAGE_KEY = 'anime_chassis_custom_poses_v1';

const QUICK_TORSO_JOINTS: EditableJointId[] = ['head', 'neck', 'chest', 'spine', 'hips'];
const QUICK_PAIR_ROWS: Array<{
  labelRu: string;
  labelEn: string;
  lId: EditableJointId;
  rId: EditableJointId;
}> = [
  { labelRu: 'Ключица', labelEn: 'Clavicle', lId: 'leftShoulder', rId: 'rightShoulder' },
  { labelRu: 'Плечо', labelEn: 'Upper Arm', lId: 'leftUpperArm', rId: 'rightUpperArm' },
  { labelRu: 'Локоть', labelEn: 'Elbow', lId: 'leftLowerArm', rId: 'rightLowerArm' },
  { labelRu: 'Кисть ★', labelEn: 'Hand ★', lId: 'leftHand', rId: 'rightHand' },
  { labelRu: 'Бедро', labelEn: 'Thigh', lId: 'leftUpperLeg', rId: 'rightUpperLeg' },
  { labelRu: 'Колено', labelEn: 'Knee', lId: 'leftLowerLeg', rId: 'rightLowerLeg' },
  { labelRu: 'Стопа ★', labelEn: 'Foot ★', lId: 'leftFoot', rId: 'rightFoot' },
];

function loadSavedPosesFromStorage(): SavedCustomPose[] {
  try {
    const raw = localStorage.getItem(CUSTOM_POSES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedCustomPose =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Boolean(item.snapshot) &&
        Array.isArray(item.snapshot.hipsPos) &&
        typeof item.snapshot.quats === 'object',
    );
  } catch {
    return [];
  }
}

export const AnimeMannequinStudio: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const importPosesInputRef = useRef<HTMLInputElement | null>(null);
  const { isFullscreen, toggleFullscreen } = useViewportFullscreen();
  const { lang, isEn } = useLanguage();

  const [cameraFocus, setCameraFocus] = useState<CameraFocusTarget>('body');
  const [handRefMode, setHandRefMode] = useState<'off' | 'left' | 'right'>('off');
  const [handSide, setHandSide] = useState<'both' | 'left' | 'right'>('both');
  const [handPresetId, setHandPresetId] = useState<string>(HAND_GESTURE_PRESETS[0].id);
  const [fingerState, setFingerState] = useState<FingerCurlState>(HAND_GESTURE_PRESETS[0].state);

  const [modelSource, setModelSource] = useState<ModelSource>('vrm_male');
  const [useVrmTexture, setUseVrmTexture] = useState<boolean>(true);
  const [activePresetId, setActivePresetId] = useState<string>(POSE_PRESETS[0].id);

  // Saved custom poses
  const [savedPoses, setSavedPoses] = useState<SavedCustomPose[]>(() => loadSavedPosesFromStorage());
  const [newPoseName, setNewPoseName] = useState<string>('');
  const [activeCustomPoseId, setActiveCustomPoseId] = useState<string | null>(null);

  const [showPlumbLine, setShowPlumbLine] = useState<boolean>(true);
  const [showTiltAxes, setShowTiltAxes] = useState<boolean>(true);
  const [showHeadRuler, setShowHeadRuler] = useState<boolean>(true);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('realistic');
  const [fov, setFov] = useState<number>(40);
  const [lightAzimuth, setLightAzimuth] = useState<number>(40);
  const [lightElevation, setLightElevation] = useState<number>(38);
  const [rimLight, setRimLight] = useState<boolean>(true);

  // Direct 3D pose editor state
  const [selectedJoint, setSelectedJoint] = useState<EditableJointId | null>(null);
  const [hoveredJoint, setHoveredJoint] = useState<EditableJointId | null>(null);
  const [manipMode, setManipMode] = useState<ManipMode>('fk');
  const [hipsTranslate, setHipsTranslate] = useState<boolean>(false);
  const [showJointHandles, setShowJointHandles] = useState<boolean>(true);
  const [jointLimitsEnabled, setJointLimitsEnabled] = useState<boolean>(true);
  const [poleSwivel, setPoleSwivel] = useState<number>(0);
  const [selectedEuler, setSelectedEuler] = useState<[number, number, number]>([0, 0, 0]);
  const [undoCount, setUndoCount] = useState<number>(0);
  const [redoCount, setRedoCount] = useState<number>(0);
  const [rigVersion, setRigVersion] = useState<number>(0);

  const [customFileName, setCustomFileName] = useState<string | null>(null);
  const [customFileUrl, setCustomFileUrl] = useState<string | null>(null);
  const [vrmLoading, setVrmLoading] = useState<boolean>(true);
  const [vrmError, setVrmError] = useState<string | null>(null);
  const [vrmInfo, setVrmInfo] = useState<{ title: string; heads: number; isHumanoid: boolean } | null>(null);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const transformRef = useRef<TransformControls | null>(null);
  const ikDummyRef = useRef<THREE.Object3D | null>(null);
  const handleMeshesRef = useRef<Map<EditableJointId, THREE.Mesh>>(new Map());

  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const lightGizmoRef = useRef<THREE.Mesh | null>(null);
  const gradientTexRef = useRef<THREE.DataTexture | null>(null);

  const rigContainerRef = useRef<THREE.Group | null>(null);
  const vrmRigRef = useRef<VrmRigResult | null>(null);
  const focusDistanceRef = useRef<number>(2.75);

  const undoStackRef = useRef<PoseSnapshot[]>([]);
  const redoStackRef = useRef<PoseSnapshot[]>([]);
  const preDragSnapshotRef = useRef<PoseSnapshot | null>(null);
  const sliderUndoArmedRef = useRef<boolean>(false);

  const helpersRef = useRef({ showPlumbLine, showTiltAxes, showHeadRuler });
  helpersRef.current = { showPlumbLine, showTiltAxes, showHeadRuler };
  const selectedJointRef = useRef<EditableJointId | null>(selectedJoint);
  selectedJointRef.current = selectedJoint;
  const hoveredJointRef = useRef<EditableJointId | null>(hoveredJoint);
  hoveredJointRef.current = hoveredJoint;
  const manipModeRef = useRef<ManipMode>(manipMode);
  manipModeRef.current = manipMode;
  const showJointHandlesRef = useRef<boolean>(showJointHandles);
  showJointHandlesRef.current = showJointHandles;
  const jointLimitsEnabledRef = useRef<boolean>(jointLimitsEnabled);
  jointLimitsEnabledRef.current = jointLimitsEnabled;
  const poleSwivelRef = useRef<number>(poleSwivel);
  poleSwivelRef.current = poleSwivel;
  const handRefModeRef = useRef<'off' | 'left' | 'right'>(handRefMode);
  handRefModeRef.current = handRefMode;
  const cameraFocusRef = useRef<CameraFocusTarget>(cameraFocus);
  cameraFocusRef.current = cameraFocus;

  // Persist custom poses in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_POSES_STORAGE_KEY, JSON.stringify(savedPoses));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedPoses]);

  const getActiveRig = useCallback((): VrmRigResult | null => {
    return vrmRigRef.current ?? null;
  }, []);

  const pushUndoSnapshot = useCallback((snap: PoseSnapshot) => {
    undoStackRef.current.push(snap);
    if (undoStackRef.current.length > MAX_UNDO) {
      undoStackRef.current.shift();
    }
    redoStackRef.current = [];
    setUndoCount(undoStackRef.current.length);
    setRedoCount(0);
  }, []);

  const syncSelectedEuler = useCallback(() => {
    const jId = selectedJointRef.current;
    const rig = getActiveRig();
    if (!jId || !rig) return;
    const obj = rig.getJointObject(jId);
    if (!obj) return;
    const e = new THREE.Euler(0, 0, 0, 'YXZ').setFromQuaternion(obj.quaternion);
    setSelectedEuler([
      Math.round(THREE.MathUtils.radToDeg(e.x)),
      Math.round(THREE.MathUtils.radToDeg(e.y)),
      Math.round(THREE.MathUtils.radToDeg(e.z)),
    ]);
  }, [getActiveRig]);

  const syncIkDummyToJoint = useCallback(() => {
    const rig = getActiveRig();
    const dummy = ikDummyRef.current;
    const jId = selectedJointRef.current;
    if (!rig || !dummy || !jId) return;
    const obj = rig.getJointObject(jId);
    if (!obj) return;
    rig.root.updateMatrixWorld(true);
    obj.getWorldPosition(dummy.position);
  }, [getActiveRig]);

  const performUndo = useCallback(() => {
    const rig = getActiveRig();
    const prev = undoStackRef.current.pop();
    if (!rig || !prev) return;
    redoStackRef.current.push(rig.captureSnapshot());
    rig.restoreSnapshot(prev);
    syncIkDummyToJoint();
    syncSelectedEuler();
    setActivePresetId('');
    setActiveCustomPoseId(null);
    setUndoCount(undoStackRef.current.length);
    setRedoCount(redoStackRef.current.length);
  }, [getActiveRig, syncIkDummyToJoint, syncSelectedEuler]);

  const performRedo = useCallback(() => {
    const rig = getActiveRig();
    const next = redoStackRef.current.pop();
    if (!rig || !next) return;
    undoStackRef.current.push(rig.captureSnapshot());
    rig.restoreSnapshot(next);
    syncIkDummyToJoint();
    syncSelectedEuler();
    setActivePresetId('');
    setActiveCustomPoseId(null);
    setUndoCount(undoStackRef.current.length);
    setRedoCount(redoStackRef.current.length);
  }, [getActiveRig, syncIkDummyToJoint, syncSelectedEuler]);

  // Initialize Three.js viewport + TransformControls + clickable 3D joint handles
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0f16);

    const w = host.clientWidth || 800;
    const h = host.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(fov, w / h, 0.05, 60);
    camera.position.set(1.4, 1.35, 2.55);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, 0.92, 0);
    controls.minDistance = 0.14;
    controls.maxDistance = 9;
    controls.update();
    controlsRef.current = controls;

    const grid = new THREE.GridHelper(4.5, 18, 0x2a354d, 0x161c2a);
    scene.add(grid);

    const hemi = new THREE.HemisphereLight(0xe0ecff, 0x1e2536, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff8ed, 1.9);
    scene.add(keyLight);
    scene.add(keyLight.target);
    keyLightRef.current = keyLight;

    const fill = new THREE.DirectionalLight(0x8bb4ff, 0.42);
    fill.position.set(-4, 2, -2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x60a5fa, 1.0);
    rim.position.set(0, 2.5, -4);
    scene.add(rim);
    rimLightRef.current = rim;

    const gizmo = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 }),
    );
    scene.add(gizmo);
    lightGizmoRef.current = gizmo;

    const gradTex = createToonGradient(2);
    gradientTexRef.current = gradTex;

    const container = new THREE.Group();
    scene.add(container);
    rigContainerRef.current = container;

    const ikDummy = new THREE.Object3D();
    scene.add(ikDummy);
    ikDummyRef.current = ikDummy;

    const transform = new TransformControls(camera, renderer.domElement);
    transform.setSize(0.62);
    transform.setSpace('local');
    transform.setMode('rotate');
    scene.add(transform.getHelper());
    transformRef.current = transform;

    transform.addEventListener('dragging-changed', (ev) => {
      const isDraggingGizmo = Boolean((ev as { value?: unknown }).value);
      controls.enabled = !isDraggingGizmo;
      const activeRig = vrmRigRef.current;
      if (isDraggingGizmo) {
        preDragSnapshotRef.current = activeRig ? activeRig.captureSnapshot() : null;
      } else {
        if (preDragSnapshotRef.current) {
          pushUndoSnapshot(preDragSnapshotRef.current);
          preDragSnapshotRef.current = null;
        }
        setActivePresetId('');
        setActiveCustomPoseId(null);
        syncSelectedEuler();
      }
    });

    transform.addEventListener('objectChange', () => {
      const activeRig = vrmRigRef.current;
      if (!activeRig) return;
      const sel = selectedJointRef.current;
      const meta = sel ? JOINT_META_BY_ID[sel] : null;
      if (manipModeRef.current === 'ik' && meta?.ikLimb) {
        activeRig.solveTwoBoneIK(meta.ikLimb, ikDummy.position, poleSwivelRef.current);
      } else {
        if (jointLimitsEnabledRef.current && sel) {
          activeRig.clampJointRotation?.(sel);
        }
        activeRig.updateGuides();
      }
      syncSelectedEuler();
    });

    const handlesGroup = new THREE.Group();
    handlesGroup.renderOrder = 25;
    scene.add(handlesGroup);

    const sphereGeoFinger = new THREE.SphereGeometry(0.0085, 10, 10);
    const sphereGeoSmall = new THREE.SphereGeometry(0.021, 14, 12);
    const sphereGeoMain = new THREE.SphereGeometry(0.026, 14, 12);
    const ikDiamondGeo = new THREE.OctahedronGeometry(0.032, 0);
    const handleMats: THREE.MeshBasicMaterial[] = [];

    for (const j of EDITABLE_JOINTS) {
      const geo = j.isFinger
        ? sphereGeoFinger
        : j.ikLimb
          ? ikDiamondGeo
          : j.group === 'torso'
            ? sphereGeoMain
            : sphereGeoSmall;
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(j.colorHex),
        transparent: true,
        opacity: 0.85,
        depthTest: false,
      });
      handleMats.push(mat);
      const m = new THREE.Mesh(geo, mat);
      m.renderOrder = 25;
      m.visible = false;
      m.userData = { jointId: j.id, baseColor: j.colorHex };
      handlesGroup.add(m);
      handleMeshesRef.current.set(j.id, m);
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let downOnGizmo = false;

    const pickHandle = (clientX: number, clientY: number): EditableJointId | null => {
      if (!showJointHandlesRef.current) return null;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const visibleHandles = Array.from(handleMeshesRef.current.values()).filter((m) => m.visible);
      const hits = raycaster.intersectObjects(visibleHandles, false);
      if (hits.length === 0) return null;
      return (hits[0].object.userData.jointId as EditableJointId) ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      downOnGizmo = Boolean(transform.axis) || transform.dragging;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (transform.dragging || transform.axis) {
        renderer.domElement.style.cursor = 'grabbing';
        if (hoveredJointRef.current !== null) setHoveredJoint(null);
        return;
      }
      const hit = pickHandle(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : '';
      if (hit !== hoveredJointRef.current) {
        setHoveredJoint(hit);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (downOnGizmo || transform.dragging) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
      const hit = pickHandle(e.clientX, e.clientY);
      if (hit) {
        setSelectedJoint(hit);
        const meta = JOINT_META_BY_ID[hit];
        if (meta?.ikLimb && manipModeRef.current === 'ik') {
          setPoleSwivel(0);
        }
      } else if (e.button === 0 && !transform.axis) {
        setSelectedJoint(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!host) return;
      const cw = host.clientWidth;
      const ch = host.clientHeight;
      if (cw <= 0 || ch <= 0) return;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(host);

    const tmpWorld = new THREE.Vector3();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();

      const activeRig = vrmRigRef.current;
      const handlesVisible = showJointHandlesRef.current && Boolean(activeRig?.isHumanoid);
      handlesGroup.visible = handlesVisible;

      if (handlesVisible && activeRig) {
        activeRig.root.updateMatrixWorld(true);
        const sel = selectedJointRef.current;
        const hov = hoveredJointRef.current;
        const isIk = manipModeRef.current === 'ik';
        const refSide = handRefModeRef.current;
        const activeFingerSide =
          refSide !== 'off'
            ? refSide
            : cameraFocusRef.current === 'leftHand'
              ? 'left'
              : cameraFocusRef.current === 'rightHand'
                ? 'right'
                : null;
        for (const [jId, mesh] of handleMeshesRef.current.entries()) {
          const bone = activeRig.getJointObject(jId);
          if (!bone) {
            mesh.visible = false;
            continue;
          }
          const meta = JOINT_META_BY_ID[jId];
          if (meta.isFinger) {
            if (meta.fingerSide !== activeFingerSide) {
              mesh.visible = false;
              continue;
            }
          } else if (refSide !== 'off') {
            const allowedWrist = refSide === 'left' ? 'leftHand' : 'rightHand';
            const allowedElbow = refSide === 'left' ? 'leftLowerArm' : 'rightLowerArm';
            if (jId !== allowedWrist && jId !== allowedElbow) {
              mesh.visible = false;
              continue;
            }
          }
          mesh.visible = true;
          bone.getWorldPosition(tmpWorld);
          mesh.position.copy(tmpWorld);

          const mat = mesh.material as THREE.MeshBasicMaterial;
          if (jId === sel) {
            mat.color.setHex(0xffffff);
            mat.opacity = 1;
            mesh.scale.setScalar(1.38);
          } else if (jId === hov) {
            mat.color.setHex(0xe0f2fe);
            mat.opacity = 0.96;
            mesh.scale.setScalar(1.28);
          } else {
            mat.color.set(mesh.userData.baseColor as string);
            mat.opacity = isIk && !meta.ikLimb && jId !== 'hips' ? 0.42 : 0.84;
            mesh.scale.setScalar(1.0);
          }
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      transform.detach();
      transform.dispose();
      controls.dispose();
      vrmRigRef.current?.dispose();
      sphereGeoFinger.dispose();
      sphereGeoSmall.dispose();
      sphereGeoMain.dispose();
      ikDiamondGeo.dispose();
      handleMats.forEach((m) => m.dispose());
      gradTex.dispose();
      gizmo.geometry.dispose();
      (gizmo.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [pushUndoSnapshot, syncSelectedEuler]);

  // Attach/detach TransformControls when selection, manipMode, or rig changes
  useEffect(() => {
    const transform = transformRef.current;
    const ikDummy = ikDummyRef.current;
    const rig = getActiveRig();
    if (!transform || !ikDummy) return;

    if (!selectedJoint || !rig || !rig.isHumanoid || !showJointHandles) {
      transform.detach();
      return;
    }

    const bone = rig.getJointObject(selectedJoint);
    if (!bone) {
      transform.detach();
      return;
    }

    const meta = JOINT_META_BY_ID[selectedJoint];
    rig.root.updateMatrixWorld(true);

    if (meta.isFinger) {
      transform.setMode('rotate');
      transform.setSpace('local');
      transform.setSize(0.22);
      transform.attach(bone);
    } else if (manipMode === 'ik' && meta.ikLimb) {
      bone.getWorldPosition(ikDummy.position);
      transform.setMode('translate');
      transform.setSpace('world');
      transform.setSize(0.58);
      transform.attach(ikDummy);
    } else if (selectedJoint === 'hips' && (manipMode === 'ik' || hipsTranslate)) {
      transform.setMode('translate');
      transform.setSpace('world');
      transform.setSize(0.62);
      transform.attach(bone);
    } else {
      transform.setMode('rotate');
      transform.setSpace('local');
      transform.setSize(0.6);
      transform.attach(bone);
    }

    syncSelectedEuler();
  }, [selectedJoint, manipMode, hipsTranslate, showJointHandles, rigVersion, getActiveRig, syncSelectedEuler]);

  // Keyboard shortcuts for Pose Editor (R, G, H, Delete, Ctrl+Z/Y, Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) performRedo();
        else performUndo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        performRedo();
        return;
      }
      const k = e.key.toLowerCase();
      if (k === 'r') {
        setManipMode('fk');
        setHipsTranslate(false);
      } else if (k === 'g') {
        setManipMode('ik');
        if (selectedJointRef.current === 'hips') setHipsTranslate(true);
      } else if (k === 'h') {
        setShowJointHandles((v) => !v);
      } else if (e.key === 'Escape') {
        if (!document.fullscreenElement) {
          setSelectedJoint(null);
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const rig = getActiveRig();
        const sel = selectedJointRef.current;
        if (rig && sel) {
          pushUndoSnapshot(rig.captureSnapshot());
          rig.resetJoint(sel);
          syncIkDummyToJoint();
          syncSelectedEuler();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [getActiveRig, performRedo, performUndo, pushUndoSnapshot, syncIkDummyToJoint, syncSelectedEuler]);

  // Load VRM or static sculpt model (built-in preset or user local upload)
  useEffect(() => {
    const container = rigContainerRef.current;
    const gradTex = gradientTexRef.current;
    if (!container || !gradTex) return;

    let cancelled = false;
    const presetSpec = MODEL_PRESETS.find((p) => p.id === modelSource);
    const targetUrl =
      modelSource === 'custom' && customFileUrl
        ? customFileUrl
        : presetSpec?.url ?? './models/mannequin-male.vrm';

    transformRef.current?.detach();
    setSelectedJoint(null);
    setHoveredJoint(null);
    setHandRefMode('off');
    setCameraFocus('body');
    if (vrmRigRef.current) {
      container.remove(vrmRigRef.current.root);
      vrmRigRef.current.dispose();
      vrmRigRef.current = null;
    }
    undoStackRef.current = [];
    redoStackRef.current = [];
    setUndoCount(0);
    setRedoCount(0);

    setVrmLoading(true);
    setVrmError(null);

    loadVrmMannequin(targetUrl, shadingMode, gradTex, useVrmTexture)
      .then((vrmRig) => {
        if (cancelled) {
          vrmRig.dispose();
          return;
        }
        vrmRig.setHelpersVisible(helpersRef.current);
        if (vrmRig.isHumanoid) {
          vrmRig.applyPose(DEFAULT_POSE, true, 'feet');
        }
        container.add(vrmRig.root);
        vrmRigRef.current = vrmRig;
        setVrmInfo({
          title: vrmRig.title,
          heads: vrmRig.estimatedHeads,
          isHumanoid: vrmRig.isHumanoid,
        });
        focusDistanceRef.current = vrmRig.recommendedDistance;
        if (cameraRef.current && controlsRef.current) {
          const targetCenter = new THREE.Vector3(0, 0.9, 0);
          controlsRef.current.target.copy(targetCenter);
          setCameraToPreset(
            cameraRef.current,
            targetCenter,
            vrmRig.isWidePair ? 'front' : 'threeQuarter',
            vrmRig.recommendedDistance,
          );
          controlsRef.current.update();
        }
        setActivePresetId(POSE_PRESETS[0].id);
        setActiveCustomPoseId(null);
        setVrmLoading(false);
        setRigVersion((v) => v + 1);
      })
      .catch((err) => {
        if (cancelled) return;
        setVrmLoading(false);
        setVrmError(err instanceof Error ? err.message : '__ERR__');
      });

    return () => {
      cancelled = true;
    };
  }, [modelSource, customFileUrl]);

  // Update VRM shader / texture mode without reloading the model
  useEffect(() => {
    const gradTex = gradientTexRef.current;
    if (!gradTex || !vrmRigRef.current) return;
    vrmRigRef.current.setShading(shadingMode, gradTex, useVrmTexture);
  }, [shadingMode, useVrmTexture]);

  // Update Step-0 helpers visibility cleanly
  useEffect(() => {
    if (!vrmRigRef.current) return;
    vrmRigRef.current.setHelpersVisible({ showPlumbLine, showTiltAxes, showHeadRuler });
    vrmRigRef.current.updateGuides();
  }, [showPlumbLine, showTiltAxes, showHeadRuler]);

  // Update lighting
  useEffect(() => {
    const keyLight = keyLightRef.current;
    const rim = rimLightRef.current;
    const controls = controlsRef.current;
    const gizmo = lightGizmoRef.current;
    if (!keyLight || !rim || !controls || !gizmo) return;

    keyLight.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, controls.target, 5));
    keyLight.target.position.copy(controls.target);
    gizmo.position.copy(computeKeyLightPosition(lightAzimuth, lightElevation, controls.target, 2.0));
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
    setCameraToPreset(cameraRef.current, controlsRef.current.target, preset, focusDistanceRef.current);
    controlsRef.current.update();
  };

  const focusCameraOn = (target: CameraFocusTarget, overrideDist?: number) => {
    setCameraFocus(target);
    if (target !== 'leftHand' && target !== 'rightHand') {
      setHandRefMode('off');
    }
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const rig = getActiveRig();
    if (!camera || !controls) return;

    const newTarget = new THREE.Vector3(0, 0.92, 0);
    let dist = overrideDist ?? rig?.recommendedDistance ?? 2.75;

    if (target !== 'body' && rig) {
      rig.root.updateMatrixWorld(true);
      if (target === 'head') {
        const hb = rig.getJointObject('head');
        if (hb) hb.getWorldPosition(newTarget);
        newTarget.y += 0.06;
        dist = overrideDist ?? 0.56;
      } else if (target === 'leftHand' || target === 'rightHand') {
        const hb = rig.getJointObject(target);
        if (hb) hb.getWorldPosition(newTarget);
        newTarget.y -= 0.055;
        dist = overrideDist ?? 0.42;
      } else if (target === 'foot') {
        const fb = rig.getJointObject('leftFoot');
        if (fb) fb.getWorldPosition(newTarget);
        newTarget.y -= 0.03;
        newTarget.z += 0.04;
        dist = overrideDist ?? 0.44;
      }
    }

    focusDistanceRef.current = dist;
    controls.target.copy(newTarget);
    setCameraToPreset(
      camera,
      newTarget,
      target === 'foot' || target === 'body' ? 'threeQuarter' : 'front',
      dist,
    );
    controls.update();
  };

  const enterHandRefMode = (side: 'left' | 'right') => {
    setHandRefMode(side);
    setHandSide(side);
    setManipMode('fk');
    setHipsTranslate(false);
    setShowPlumbLine(false);
    setShowTiltAxes(false);
    setShowHeadRuler(false);
    setSelectedJoint(side === 'left' ? 'leftHand' : 'rightHand');
    focusCameraOn(side === 'left' ? 'leftHand' : 'rightHand', 0.30);
  };

  const exitHandRefMode = () => {
    setHandRefMode('off');
    setSelectedJoint(null);
    focusCameraOn('body');
  };

  const applyHandGesturePreset = (presetId: string, state: FingerCurlState) => {
    const rig = getActiveRig();
    if (rig) pushUndoSnapshot(rig.captureSnapshot());
    setHandPresetId(presetId);
    setFingerState(state);
    rig?.setHandGesture(handSide, state);
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  const updateFingerCurl = (finger: keyof Omit<FingerCurlState, 'spread'>, val: number) => {
    const next = { ...fingerState, [finger]: val };
    setHandPresetId('');
    setFingerState(next);
    vrmRigRef.current?.setHandGesture(handSide, next);
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  const updateFingerSpread = (valPct: number) => {
    const next = { ...fingerState, spread: valPct / 100 };
    setHandPresetId('');
    setFingerState(next);
    vrmRigRef.current?.setHandGesture(handSide, next);
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  const applyPresetPose = (nextPose: PoseState, presetId: string, nextGround: 'feet' | 'none' = 'feet') => {
    const rig = getActiveRig();
    if (rig) {
      pushUndoSnapshot(rig.captureSnapshot());
      rig.applyPose(nextPose, true, nextGround);
      syncIkDummyToJoint();
      syncSelectedEuler();
    }
    setActivePresetId(presetId);
    setActiveCustomPoseId(null);
  };

  const handleMirrorPose = () => {
    const rig = getActiveRig();
    if (!rig) return;
    pushUndoSnapshot(rig.captureSnapshot());
    rig.mirrorCurrentPose();
    syncIkDummyToJoint();
    syncSelectedEuler();
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  const handleGroundToFloor = () => {
    const rig = getActiveRig();
    if (!rig) return;
    pushUndoSnapshot(rig.captureSnapshot());
    rig.groundToFloor();
    syncIkDummyToJoint();
  };

  const handleSelectedEulerChange = (axisIdx: 0 | 1 | 2, degVal: number) => {
    const rig = getActiveRig();
    if (!rig || !selectedJoint) return;
    const obj = rig.getJointObject(selectedJoint);
    if (!obj) return;
    if (!sliderUndoArmedRef.current) {
      sliderUndoArmedRef.current = true;
      pushUndoSnapshot(rig.captureSnapshot());
    }
    const nextEuler: [number, number, number] = [...selectedEuler] as [number, number, number];
    nextEuler[axisIdx] = degVal;
    setSelectedEuler(nextEuler);
    obj.quaternion.setFromEuler(
      new THREE.Euler(
        THREE.MathUtils.degToRad(nextEuler[0]),
        THREE.MathUtils.degToRad(nextEuler[1]),
        THREE.MathUtils.degToRad(nextEuler[2]),
        'YXZ',
      ),
    );
    if (jointLimitsEnabledRef.current) {
      rig.clampJointRotation?.(selectedJoint);
      syncSelectedEuler();
    }
    rig.updateGuides();
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  const handlePoleSwivelChange = (val: number) => {
    setPoleSwivel(val);
    const rig = getActiveRig();
    const ikDummy = ikDummyRef.current;
    const meta = selectedJoint ? JOINT_META_BY_ID[selectedJoint] : null;
    if (!rig || !ikDummy || !meta?.ikLimb) return;
    rig.solveTwoBoneIK(meta.ikLimb, ikDummy.position, val);
    setActivePresetId('');
    setActiveCustomPoseId(null);
  };

  // Custom Saved Poses handlers
  const handleSaveCustomPose = () => {
    const rig = getActiveRig();
    if (!rig) return;
    const trimmed = newPoseName.trim();
    const name = trimmed || (isEn ? `Pose ${savedPoses.length + 1}` : `Моя поза ${savedPoses.length + 1}`);
    const entry: SavedCustomPose = {
      id: `pose_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      createdAt: Date.now(),
      snapshot: rig.captureSnapshot(),
    };
    setSavedPoses((prev) => [entry, ...prev]);
    setActiveCustomPoseId(entry.id);
    setActivePresetId('');
    setNewPoseName('');
  };

  const handleApplyCustomPose = (item: SavedCustomPose) => {
    const rig = getActiveRig();
    if (!rig) return;
    pushUndoSnapshot(rig.captureSnapshot());
    rig.restoreSnapshot(item.snapshot);
    syncIkDummyToJoint();
    syncSelectedEuler();
    setActiveCustomPoseId(item.id);
    setActivePresetId('');
  };

  const handleOverwriteCustomPose = (id: string) => {
    const rig = getActiveRig();
    if (!rig) return;
    const snap = rig.captureSnapshot();
    setSavedPoses((prev) => prev.map((p) => (p.id === id ? { ...p, snapshot: snap } : p)));
    setActiveCustomPoseId(id);
    setActivePresetId('');
  };

  const handleDeleteCustomPose = (id: string) => {
    setSavedPoses((prev) => prev.filter((p) => p.id !== id));
    if (activeCustomPoseId === id) setActiveCustomPoseId(null);
  };

  const handleExportPosesJson = () => {
    const blob = new Blob([JSON.stringify(savedPoses, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-anime-poses.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportPosesJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (item): item is SavedCustomPose =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            Boolean(item.snapshot) &&
            Array.isArray(item.snapshot.hipsPos) &&
            typeof item.snapshot.quats === 'object',
        );
        if (valid.length > 0) {
          setSavedPoses((prev) => {
            const seen = new Set(prev.map((p) => p.id));
            return [...prev, ...valid.filter((p) => !seen.has(p.id))];
          });
        }
      }
    } catch {
      // Ignore malformed JSON
    } finally {
      e.target.value = '';
    }
  };

  // Revoke object URL on unmount or file change
  useEffect(() => {
    return () => {
      if (customFileUrl) URL.revokeObjectURL(customFileUrl);
    };
  }, [customFileUrl]);

  const handleLocalGlbUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const nextUrl = URL.createObjectURL(file);
    setCustomFileUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextUrl;
    });
    setCustomFileName(file.name);
    setModelSource('custom');
    e.target.value = '';
  };

  const clearCustomFile = () => {
    setCustomFileName(null);
    setCustomFileUrl(null);
    setModelSource('vrm_male');
  };

  const displayHeads = vrmInfo?.heads ?? 6.8;
  const isPosable = vrmInfo ? vrmInfo.isHumanoid : true;
  const activeModelSpec = MODEL_PRESETS.find((m) => m.id === modelSource);
  const selectedMeta = selectedJoint ? JOINT_META_BY_ID[selectedJoint] : null;

  return (
    <div className="studio-layout">
      {/* Left Sidebar: Model Picker, Surface, Hand Gestures & Guides */}
      <aside className="sidebar">
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Anime Mannequin (VRoid)' : 'Аниме-манекен (VRoid)'}</span>
            <UserCheck size={13} />
          </div>

          <div className="two-col">
            {MODEL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`pill-btn grid-2 ${modelSource === preset.id ? 'active' : ''}`}
                onClick={() => setModelSource(preset.id)}
              >
                {isEn ? preset.badgeEn : preset.badgeRu}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>
            {modelSource === 'custom' && customFileName
              ? `${isEn ? 'Loaded:' : 'Загружена:'} ${customFileName}`
              : activeModelSpec
                ? isEn
                  ? activeModelSpec.descEn
                  : activeModelSpec.descRu
                : null}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".vrm,.glb,.gltf"
            style={{ display: 'none' }}
            onChange={handleLocalGlbUpload}
          />
          <div className="two-col">
            <button type="button" className="btn-action small" onClick={() => fileInputRef.current?.click()}>
              <Upload size={12} /> {isEn ? 'Other .vrm/.glb' : 'Другой .vrm/.glb'}
            </button>
            {modelSource === 'custom' && (
              <button type="button" className="btn-action small danger" onClick={clearCustomFile}>
                {isEn ? 'Restore Default' : 'Вернуть основу'}
              </button>
            )}
          </div>
        </div>

        <div className="panel-section">
          <div className="section-title">{isEn ? 'Surface & Textures' : 'Поверхность и текстура'}</div>
          <label className="toggle-row">
            <span>{isEn ? 'Show original textures' : 'Показывать исходные текстуры'}</span>
            <input
              type="checkbox"
              checked={useVrmTexture}
              onChange={(e) => setUseVrmTexture(e.target.checked)}
            />
          </label>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>
            {isEn
              ? 'Turn off textures (or pick "Gypsum") to read pure form shadow planes cleanly.'
              : 'Выключи текстуру (или включи «Гипс»), чтобы видеть только чистые грани тени на форме.'}
          </div>
        </div>

        {isPosable && (
          <div className="panel-section">
            <div className="section-title">
              <span>{isEn ? 'Hands & Fingers (Gestures)' : 'Кисти и пальцы (Жесты)'}</span>
              <div className="btn-group">
                {(['both', 'left', 'right'] as const).map((sKey) => (
                  <button
                    key={sKey}
                    type="button"
                    className={`btn-chip ${handSide === sKey ? 'active' : ''}`}
                    onClick={() => setHandSide(sKey)}
                  >
                    {sKey === 'both' ? (isEn ? 'Both' : 'Обе') : sKey === 'left' ? (isEn ? 'L' : 'Л') : isEn ? 'R' : 'П'}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
              {HAND_GESTURE_PRESETS.map((gp) => (
                <button
                  key={gp.id}
                  type="button"
                  className={`joint-pick-btn ${handPresetId === gp.id ? 'active' : ''}`}
                  onClick={() => applyHandGesturePreset(gp.id, gp.state)}
                >
                  {isEn ? gp.labelEn : gp.label}
                </button>
              ))}
            </div>
            <JointSlider label={isEn ? 'Thumb' : 'Большой'} min={0} max={100} unit="%" value={fingerState.thumb} onChange={(v) => updateFingerCurl('thumb', v)} />
            <JointSlider label={isEn ? 'Index' : 'Указательный'} min={0} max={100} unit="%" value={fingerState.index} onChange={(v) => updateFingerCurl('index', v)} />
            <JointSlider label={isEn ? 'Middle' : 'Средний'} min={0} max={100} unit="%" value={fingerState.middle} onChange={(v) => updateFingerCurl('middle', v)} />
            <JointSlider label={isEn ? 'Ring' : 'Безымянный'} min={0} max={100} unit="%" value={fingerState.ring} onChange={(v) => updateFingerCurl('ring', v)} />
            <JointSlider label={isEn ? 'Pinky' : 'Мизинец'} min={0} max={100} unit="%" value={fingerState.little} onChange={(v) => updateFingerCurl('little', v)} />
            <JointSlider
              label={isEn ? 'Spread' : 'Разведение'}
              min={-40}
              max={100}
              unit="%"
              value={Math.round((fingerState.spread ?? 0) * 100)}
              onChange={updateFingerSpread}
            />
          </div>
        )}

        <div className="panel-section">
          <div className="section-title">{isEn ? 'Step 0: Balance & Proportions' : 'Шаг 0: Баланс и пропорции'}</div>
          {isPosable && (
            <>
              <label className="toggle-row">
                <span>{isEn ? 'Center-of-gravity plumb line' : 'Отвес центра тяжести (от ямки)'}</span>
                <input type="checkbox" checked={showPlumbLine} onChange={(e) => setShowPlumbLine(e.target.checked)} />
              </label>
              <label className="toggle-row">
                <span>{isEn ? 'Contrapposto axes (Shoulders / Hips)' : 'Оси контрапоста (Плечи / Таз)'}</span>
                <input type="checkbox" checked={showTiltAxes} onChange={(e) => setShowTiltAxes(e.target.checked)} />
              </label>
            </>
          )}
          <label className="toggle-row">
            <span>{isEn ? `Head-units ruler (${displayHeads})` : `Линейка в «Головах» (${displayHeads})`}</span>
            <input type="checkbox" checked={showHeadRuler} onChange={(e) => setShowHeadRuler(e.target.checked)} />
          </label>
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

        {/* Compact Direct Pose Editor Bar (VRM Posable Rigs only) */}
        {isPosable && (
          <div className="pose-toolbar-strip">
            <div className="btn-group">
              <button
                type="button"
                className={`btn-chip ${manipMode === 'fk' ? 'active' : ''}`}
                onClick={() => {
                  setManipMode('fk');
                  setHipsTranslate(false);
                }}
                title={isEn ? 'Key R — rotate any joint using rings' : 'Клавиша R — вращать любой сустав кольцами'}
              >
                <RotateCw size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
                {isEn ? 'Rotate Bones (R)' : 'Крутить кости (R)'}
              </button>
              <button
                type="button"
                className={`btn-chip ${manipMode === 'ik' ? 'active' : ''}`}
                onClick={() => setManipMode('ik')}
                title={
                  isEn
                    ? 'Key G — drag red hand/foot diamonds (elbow/knee bend automatically)'
                    : 'Клавиша G — тянуть за красные ромбики кистей и стоп (локоть/колено сгибаются сами)'
                }
              >
                <Move size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
                {isEn ? 'Drag Hands/Feet IK (G)' : 'Тянуть кисти/стопы IK (G)'}
              </button>
            </div>

            <button
              type="button"
              className={`btn-action small ${showJointHandles ? 'primary' : ''}`}
              onClick={() => setShowJointHandles((v) => !v)}
              title={
                isEn
                  ? 'Key H — hide handles & gizmo cleanly for drawing reference'
                  : 'Клавиша H — скрыть точки и кольца, чтобы спокойно срисовывать'
              }
            >
              {showJointHandles ? <Eye size={12} /> : <EyeOff size={12} />}
              {isEn
                ? `Handles (${showJointHandles ? 'On' : 'Hidden'}, H)`
                : `Точки (${showJointHandles ? 'Вкл' : 'Скрыты'}, H)`}
            </button>

            <button
              type="button"
              className={`btn-action small ${jointLimitsEnabled ? 'primary' : ''}`}
              onClick={() => setJointLimitsEnabled((v) => !v)}
              title={
                isEn
                  ? 'Anatomical Unity Humanoid joint rotation limits (keeps fingers, elbows, knees, and spine within natural ranges)'
                  : 'Анатомические ограничения углов по стандарту Unity Humanoid (не дают вывернуть пальцы, локти, колени и спину)'
              }
            >
              {jointLimitsEnabled ? <Lock size={12} /> : <Unlock size={12} />}
              {isEn
                ? `Limits: ${jointLimitsEnabled ? 'On' : 'Off'}`
                : `Лимиты: ${jointLimitsEnabled ? 'Вкл' : 'Выкл'}`}
            </button>

            <button type="button" className="btn-action small" onClick={handleGroundToFloor}>
              <ArrowDownToLine size={12} /> {isEn ? 'Ground' : 'На пол'}
            </button>

            <div className="btn-group">
              <button
                type="button"
                className={`btn-chip ${handRefMode !== 'off' ? 'active' : ''}`}
                onClick={() => (handRefMode !== 'off' ? exitHandRefMode() : enterHandRefMode(handSide === 'right' ? 'right' : 'left'))}
                title={
                  isEn
                    ? 'Dedicated Hand Reference Mode: frames hand close-up and exposes 3D finger phalanx joints'
                    : 'Режим кисти: крупный план руки с 3D-точками для каждой фаланги пальцев'
                }
              >
                <Hand size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
                {handRefMode !== 'off'
                  ? isEn
                    ? 'Exit Hand Ref'
                    : 'Выйти из кисти'
                  : isEn
                    ? 'Hand Ref'
                    : 'Режим кисти'}
              </button>
              {handRefMode !== 'off' && (
                <>
                  <button
                    type="button"
                    className={`btn-chip ${handRefMode === 'left' ? 'active' : ''}`}
                    onClick={() => enterHandRefMode('left')}
                  >
                    {isEn ? 'L' : 'Л'}
                  </button>
                  <button
                    type="button"
                    className={`btn-chip ${handRefMode === 'right' ? 'active' : ''}`}
                    onClick={() => enterHandRefMode('right')}
                  >
                    {isEn ? 'R' : 'П'}
                  </button>
                </>
              )}
            </div>

            <div
              className="btn-group"
              title={
                isEn
                  ? 'Frame camera close-up to study head, hands, or foot'
                  : 'Приблизить камеру крупно для срисовки головы, кистей или стопы'
              }
            >
              {(
                [
                  ['body', isEn ? 'Body' : 'Тело'],
                  ['head', isEn ? 'Head' : 'Голова'],
                  ['leftHand', isEn ? 'L.Hand' : 'Л.Кисть'],
                  ['rightHand', isEn ? 'R.Hand' : 'П.Кисть'],
                  ['foot', isEn ? 'Foot' : 'Стопа'],
                ] as [CameraFocusTarget, string][]
              ).map(([fKey, label]) => (
                <button
                  key={fKey}
                  type="button"
                  className={`btn-chip ${cameraFocus === fKey ? 'active' : ''}`}
                  onClick={() => focusCameraOn(fKey)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="btn-group" style={{ marginLeft: 'auto' }}>
              <button
                type="button"
                className="btn-chip"
                disabled={undoCount === 0}
                onClick={performUndo}
                title="Ctrl+Z"
                style={{ opacity: undoCount === 0 ? 0.4 : 1 }}
              >
                <Undo2 size={12} style={{ verticalAlign: -2, marginRight: 3 }} />
                {isEn ? 'Undo' : 'Отмена'}
              </button>
              <button
                type="button"
                className="btn-chip"
                disabled={redoCount === 0}
                onClick={performRedo}
                title="Ctrl+Y"
                style={{ opacity: redoCount === 0 ? 0.4 : 1 }}
              >
                <Redo2 size={12} style={{ verticalAlign: -2, marginRight: 3 }} />
                {isEn ? 'Redo' : 'Повтор'}
              </button>
            </div>
          </div>
        )}

        <div className="canvas-host" ref={hostRef}>
          {vrmLoading && (
            <div className="loading-veil">
              {isEn ? 'Loading VRM mannequin model…' : 'Загрузка VRM-модели манекена…'}
            </div>
          )}
          {vrmError && (
            <div className="loading-veil" style={{ color: '#f87171' }}>
              {vrmError === '__ERR__'
                ? isEn
                  ? 'Failed to load .vrm/.glb model'
                  : 'Ошибка загрузки .vrm/.glb модели'
                : vrmError}
            </div>
          )}
          {hoveredJoint && !selectedJoint && (
            <div
              className="hud-overlay"
              style={{ top: 12, bottom: 'auto', pointerEvents: 'none' }}
            >
              <div className="hud-pill" style={{ borderColor: 'rgba(96, 165, 250, 0.55)' }}>
                {getJointLabel(JOINT_META_BY_ID[hoveredJoint], lang)} —{' '}
                {isEn
                  ? `click to ${manipMode === 'ik' && JOINT_META_BY_ID[hoveredJoint].ikLimb ? 'drag (IK)' : 'rotate'}`
                  : `кликни, чтобы ${manipMode === 'ik' && JOINT_META_BY_ID[hoveredJoint].ikLimb ? 'тянуть (IK)' : 'крутить'}`}
              </div>
            </div>
          )}
          <div className="hud-overlay">
            <div className="hud-pill">
              {!isPosable ? (
                <>
                  <span className="desktop-hint">
                    {isEn
                      ? 'Static 3D Study Sculpt • LMB — Orbit • RMB — Pan • Scroll — Zoom • Use Light & Shader toolbar above'
                      : 'Статичный 3D-скульпт • ЛКМ — крутить • ПКМ — сдвиг • Используй свет и шейдер (Cel / Gypsum) сверху'}
                  </span>
                  <span className="mobile-hint">
                    {isEn
                      ? '1 finger — Orbit • 2 fingers — Zoom/Pan • Use Angle, Shader & Light above'
                      : '1 палец — крутить • 2 пальца — зум/сдвиг • Ракурс, шейдер и свет сверху'}
                  </span>
                </>
              ) : selectedMeta ? (
                <>
                  <span className="desktop-hint">
                    {`${isEn ? 'Selected' : 'Выбрано'}: ${getJointLabel(selectedMeta, lang)} • ${
                      manipMode === 'ik' && selectedMeta.ikLimb
                        ? isEn
                          ? 'Drag 3D arrows (Del — reset joint, Esc — deselect)'
                          : 'Тяни за 3D-стрелки (Del — сброс кости, Esc — снять выделение)'
                        : isEn
                          ? 'Drag colored rotation rings directly on model (Del — reset joint, Esc — deselect)'
                          : 'Крути за цветные кольца прямо на модели (Del — сброс кости, Esc — снять выделение)'
                    }`}
                  </span>
                  <span className="mobile-hint">
                    {`${isEn ? 'Selected' : 'Выбрано'}: ${getJointLabel(selectedMeta, lang)} • ${
                      manipMode === 'ik' && selectedMeta.ikLimb
                        ? isEn
                          ? 'Drag 3D arrows directly on model'
                          : 'Тяни 3D-стрелки прямо на модели'
                        : isEn
                          ? 'Drag colored rings directly on model'
                          : 'Тяни цветные кольца прямо на модели'
                    }`}
                  </span>
                </>
              ) : (
                <>
                  <span className="desktop-hint">
                    {isEn
                      ? 'Click any colored joint dot on the mannequin to pose directly in 3D • H — hide handles'
                      : 'Кликни по любой цветной точке на манекене, чтобы крутить сустав прямо в 3D • H — скрыть точки'}
                  </span>
                  <span className="mobile-hint">
                    {isEn
                      ? 'Tap any colored dot to pose • 1 finger — Orbit • 2 fingers — Zoom'
                      : 'Тапни по цветной точке для позы • 1 палец — крутить • 2 пальца — зум'}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar: Base Poses, Custom Saved Poses, 3D Bone Inspector & Picker (or Static Sculpt Card) */}
      <aside className="sidebar-right">
        {!isPosable ? (
          <div className="panel-section">
            <div className="section-title">
              <span>{isEn ? 'Static 3D Study Sculpt' : 'Статичный 3D-скульпт'}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)' }}>
              {activeModelSpec ? (isEn ? activeModelSpec.labelEn : activeModelSpec.labelRu) : customFileName || vrmInfo?.title}
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
              {isEn
                ? 'This .glb model is an unrigged static anatomy study sculpt (no humanoid skeleton). Use Orbit / Pan / Zoom, Light azimuth & elevation, and Shaders (Realistic / Cel / Gypsum) to study form, muscle landmarks, and light planes.'
                : 'Этот .glb-файл — статичный анатомический скульпт без скелета-рига. Крути камеру, двигай источник света и переключай шейдеры (Реализм / Цел / Гипс), чтобы изучать форму, пропорции и светотень.'}
            </p>
            <div className="fact-box green">
              <div className="fact-label">{isEn ? '💡 Want to Pose Joints & Hands?' : '💡 Нужен риг для позинга?'}</div>
              {isEn
                ? 'Switch to Male or Female Mannequin on the left panel for full 3D bone rotation, IK dragging, and custom poses.'
                : 'Выбери мужской или женский манекен слева — у них есть полный 54-костный риг, IK кистей/стоп и сохранение своих поз.'}
            </div>
            <div className="two-col">
              <button type="button" className="btn-action small primary" onClick={() => setModelSource('vrm_male')}>
                {isEn ? 'Male VRoid' : 'Мужск. VRoid'}
              </button>
              <button type="button" className="btn-action small primary" onClick={() => setModelSource('vrm_female')}>
                {isEn ? 'Female VRoid' : 'Женск. VRoid'}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* 1. Built-in Poses: ONLY Standing & T-Pose */}
            <div className="panel-section">
              <div className="section-title">
                <span>{isEn ? 'Base Poses' : 'Базовые позы'}</span>
              </div>
          <div className="two-col">
            {POSE_PRESETS.map((pr) => (
              <button
                key={pr.id}
                type="button"
                className={`pill-btn grid-2 ${activePresetId === pr.id ? 'active' : ''}`}
                onClick={() => applyPresetPose(pr.pose, pr.id, pr.groundMode ?? 'feet')}
              >
                {isEn ? pr.labelEn : pr.label}
              </button>
            ))}
          </div>
          <div className="two-col">
            <button type="button" className="btn-action small" onClick={handleMirrorPose}>
              <FlipHorizontal size={12} /> {isEn ? 'Mirror' : 'Отзеркалить'}
            </button>
            <button type="button" className="btn-action small" onClick={handleGroundToFloor}>
              <ArrowDownToLine size={12} /> {isEn ? 'Ground' : 'На пол'}
            </button>
          </div>
        </div>

        {/* 2. Custom User Poses Manager */}
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? `My Poses (${savedPoses.length})` : `Мои позы (${savedPoses.length})`}</span>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <input
              type="text"
              className="search-input"
              placeholder={isEn ? 'Pose name...' : 'Название позы...'}
              value={newPoseName}
              onChange={(e) => setNewPoseName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveCustomPose();
              }}
              style={{ flex: 1, minWidth: 0 }}
            />
            <button
              type="button"
              className="btn-action small primary"
              onClick={handleSaveCustomPose}
              title={isEn ? 'Save current pose (including hands & fingers)' : 'Сохранить текущую позу (включая кисти и пальцы)'}
            >
              <Plus size={13} /> {isEn ? 'Save' : 'Сохранить'}
            </button>
          </div>

          {savedPoses.length === 0 ? (
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>
              {isEn ? (
                <>
                  Pose the mannequin as desired and click <strong>"Save"</strong> to store it locally in your browser.
                </>
              ) : (
                <>
                  Закрути манекен в нужную позу и нажми <strong>«Сохранить»</strong> — она сохранится локально в браузере.
                </>
              )}
            </div>
          ) : (
            <div className="list-scroll" style={{ maxHeight: 175, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {savedPoses.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`pill-btn ${activeCustomPoseId === item.id ? 'active' : ''}`}
                    style={{ flex: 1, minWidth: 0, padding: '6px 9px', fontSize: 12 }}
                    onClick={() => handleApplyCustomPose(item)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn-action small"
                    style={{ padding: '6px 7px' }}
                    title={isEn ? 'Overwrite with current pose' : 'Перезаписать текущей позой'}
                    onClick={() => handleOverwriteCustomPose(item.id)}
                  >
                    <RefreshCw size={12} />
                  </button>
                  <button
                    type="button"
                    className="btn-action small danger"
                    style={{ padding: '6px 7px' }}
                    title={isEn ? 'Delete pose' : 'Удалить позу'}
                    onClick={() => handleDeleteCustomPose(item.id)}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <input
            ref={importPosesInputRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={handleImportPosesJson}
          />
          <div className="two-col">
            <button
              type="button"
              className="btn-action small"
              disabled={savedPoses.length === 0}
              style={{ opacity: savedPoses.length === 0 ? 0.45 : 1 }}
              onClick={handleExportPosesJson}
            >
              <Download size={12} /> {isEn ? 'Export .json' : 'Экспорт .json'}
            </button>
            <button
              type="button"
              className="btn-action small"
              onClick={() => importPosesInputRef.current?.click()}
            >
              <FolderOpen size={12} /> {isEn ? 'Import .json' : 'Импорт .json'}
            </button>
          </div>
        </div>

        {/* 3. Active Joint 3D Inspector */}
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? '3D Bone Inspector' : 'Редактор кости в 3D'}</span>
            {selectedMeta && (
              <span style={{ color: '#38bdf8', fontSize: 11 }}>{getJointLabel(selectedMeta, lang)}</span>
            )}
          </div>

          {!selectedMeta ? (
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.48 }}>
              {isEn ? (
                <>
                  Click any joint handle on the figure or joint button below to display{' '}
                  <strong>rotation rings (FK)</strong>. In <strong>IK (G)</strong> mode, drag the red hand/foot diamonds in 3D space and arms/legs bend naturally.
                </>
              ) : (
                <>
                  Кликни на любую точку на модели или на кнопку сустава ниже — на теле появятся{' '}
                  <strong>кольца вращения (FK)</strong>. В режиме <strong>IK (G)</strong> красные ромбы кистей и стоп
                  можно таскать в пространстве, и рука/нога сгибается сама.
                </>
              )}
            </div>
          ) : (
            <>
              <div className="two-col">
                <button
                  type="button"
                  className="btn-action small"
                  onClick={() => {
                    const rig = getActiveRig();
                    if (!rig || !selectedJoint) return;
                    pushUndoSnapshot(rig.captureSnapshot());
                    rig.resetJoint(selectedJoint);
                    syncIkDummyToJoint();
                    syncSelectedEuler();
                    setActiveCustomPoseId(null);
                  }}
                >
                  <RotateCcw size={12} /> {isEn ? 'Reset Joint' : 'Сбросить кость'}
                </button>
                {selectedMeta.mirrorPair ? (
                  <button
                    type="button"
                    className="btn-action small"
                    onClick={() => {
                      const rig = getActiveRig();
                      if (!rig || !selectedJoint) return;
                      pushUndoSnapshot(rig.captureSnapshot());
                      rig.mirrorSelectedSide(selectedJoint);
                      setActivePresetId('');
                      setActiveCustomPoseId(null);
                    }}
                  >
                    <Copy size={12} /> {isEn ? 'Mirror to Other Side' : 'На др. сторону'}
                  </button>
                ) : selectedJoint === 'hips' ? (
                  <button
                    type="button"
                    className={`btn-action small ${hipsTranslate ? 'primary' : ''}`}
                    onClick={() => setHipsTranslate((v) => !v)}
                  >
                    <Move size={12} /> {hipsTranslate ? (isEn ? 'Rotate Hips' : 'Вращать таз') : isEn ? 'Move Hips' : 'Двигать таз'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-action small"
                    onClick={() => setSelectedJoint(null)}
                  >
                    {isEn ? 'Deselect (Esc)' : 'Снять (Esc)'}
                  </button>
                )}
              </div>

              {manipMode === 'ik' && selectedMeta.ikLimb ? (
                <JointSlider
                  label={
                    selectedMeta.ikLimb.endsWith('Hand')
                      ? isEn
                        ? 'Elbow Swivel (Pole)'
                        : 'Разворот локтя (Pole)'
                      : isEn
                        ? 'Knee Swivel (Pole)'
                        : 'Разворот колена (Pole)'
                  }
                  min={-150}
                  max={150}
                  value={poleSwivel}
                  onChange={handlePoleSwivelChange}
                />
              ) : (
                <div
                  onPointerUp={() => {
                    sliderUndoArmedRef.current = false;
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <JointSlider
                    label={isEn ? 'Pitch / Forward-Back (X)' : 'Наклон вперёд/назад (X)'}
                    min={-180}
                    max={180}
                    value={selectedEuler[0]}
                    onChange={(v) => handleSelectedEulerChange(0, v)}
                  />
                  <JointSlider
                    label={isEn ? 'Yaw / Axial Twist (Y)' : 'Поворот вокруг оси (Y)'}
                    min={-180}
                    max={180}
                    value={selectedEuler[1]}
                    onChange={(v) => handleSelectedEulerChange(1, v)}
                  />
                  <JointSlider
                    label={isEn ? 'Roll / Side Tilt (Z)' : 'Наклон вбок / крен (Z)'}
                    min={-180}
                    max={180}
                    value={selectedEuler[2]}
                    onChange={(v) => handleSelectedEulerChange(2, v)}
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* 4. Quick Joint Picker */}
        <div className="panel-section">
          <div className="section-title">
            <span>{isEn ? 'Quick Joint Picker' : 'Быстрый выбор сустава'}</span>
            {selectedMeta?.ikLimb && (
              <span style={{ fontSize: 10, color: '#fda4af' }}>
                {isEn ? '★ supports IK' : '★ поддерживает IK'}
              </span>
            )}
          </div>
          {(() => {
            const activeFingerSide: 'left' | 'right' | null =
              handRefMode !== 'off'
                ? handRefMode
                : cameraFocus === 'leftHand'
                  ? 'left'
                  : cameraFocus === 'rightHand'
                    ? 'right'
                    : null;
            if (!activeFingerSide) return null;
            const wristId: EditableJointId = activeFingerSide === 'left' ? 'leftHand' : 'rightHand';
            const fingerRows: Array<{ key: FingerNameKey; en: string; ru: string }> = [
              { key: 'Thumb', en: 'Thumb', ru: 'Большой' },
              { key: 'Index', en: 'Index', ru: 'Указат.' },
              { key: 'Middle', en: 'Middle', ru: 'Средний' },
              { key: 'Ring', en: 'Ring', ru: 'Безым.' },
              { key: 'Little', en: 'Pinky', ru: 'Мизинец' },
            ];
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 6, paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#93c5fd' }}>
                    {isEn
                      ? `Finger Phalanges (${activeFingerSide === 'left' ? 'L' : 'R'})`
                      : `Фаланги пальцев (${activeFingerSide === 'left' ? 'Л' : 'П'})`}
                  </span>
                  <button
                    type="button"
                    className={`joint-pick-btn ${selectedJoint === wristId ? 'active' : ''}`}
                    onClick={() => setSelectedJoint(wristId)}
                  >
                    {isEn ? 'Wrist' : 'Запястье'}
                  </button>
                </div>
                {fingerRows.map((fr) => (
                  <div key={fr.key} style={{ display: 'grid', gridTemplateColumns: '1fr 34px 34px 34px', alignItems: 'center', gap: 4 }}>
                    <span className="joint-pair-label">{isEn ? fr.en : fr.ru}</span>
                    {(['Proximal', 'Intermediate', 'Distal'] as const).map((seg, idx) => {
                      const jId = `${activeFingerSide}${fr.key}${seg}` as EditableJointId;
                      return (
                        <button
                          key={seg}
                          type="button"
                          className={`joint-pick-btn ${selectedJoint === jId ? 'active' : ''}`}
                          onClick={() => setSelectedJoint(jId)}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            );
          })()}
          <div className="joint-chip-grid torso">
            {QUICK_TORSO_JOINTS.map((id) => (
              <button
                key={id}
                type="button"
                className={`joint-pick-btn ${selectedJoint === id ? 'active' : ''}`}
                onClick={() => setSelectedJoint(id)}
              >
                {getJointShort(JOINT_META_BY_ID[id], lang)}
              </button>
            ))}
          </div>
          <div className="joint-pair-list">
            {QUICK_PAIR_ROWS.map((row) => (
              <div key={row.lId} className="joint-pair-row">
                <span className="joint-pair-label">{isEn ? row.labelEn : row.labelRu}</span>
                <button
                  type="button"
                  className={`joint-pick-btn ${selectedJoint === row.lId ? 'active' : ''}`}
                  onClick={() => setSelectedJoint(row.lId)}
                >
                  {isEn ? 'L' : 'Л'}
                </button>
                <button
                  type="button"
                  className={`joint-pick-btn ${selectedJoint === row.rId ? 'active' : ''}`}
                  onClick={() => setSelectedJoint(row.rId)}
                >
                  {isEn ? 'R' : 'П'}
                </button>
              </div>
            ))}
          </div>
        </div>
          </>
        )}
      </aside>
    </div>
  );
};

interface JointSliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  unit?: string;
  onChange: (v: number) => void;
}

const JointSlider: React.FC<JointSliderProps> = ({
  label,
  min,
  max,
  step = 1,
  value,
  unit = '°',
  onChange,
}) => (
  <div className="slider-row">
    <div className="slider-head">
      <span>{label}</span>
      <strong>
        {step < 1 ? value.toFixed(2) : value}
        {unit}
      </strong>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  </div>
);
