import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ShadingMode } from './toonMaterials';
import { DEFAULT_POSE, PoseState } from './buildAnimeRig';
import {
  EDITABLE_JOINTS,
  EditableJointId,
  IkLimbId,
  InteractivePoseRig,
  PoseSnapshot,
} from './poseEditorTypes';
import { solveAnalyticalTwoBoneIK } from './twoBoneIK';
import { getVrmJointLimits } from './humanoidJointLimits';

export interface FingerCurlState {
  thumb: number;
  index: number;
  middle: number;
  ring: number;
  little: number;
  spread?: number;
}

export const HAND_GESTURE_PRESETS: Array<{ id: string; label: string; labelEn: string; state: FingerCurlState }> = [
  { id: 'relaxed', label: 'Расслабл.', labelEn: 'Relaxed', state: { thumb: 22, index: 24, middle: 32, ring: 40, little: 48, spread: 0.1 } },
  { id: 'open', label: 'Открытая', labelEn: 'Open', state: { thumb: 4, index: 3, middle: 3, ring: 3, little: 3, spread: 0.55 } },
  { id: 'fist', label: 'Кулак', labelEn: 'Fist', state: { thumb: 78, index: 95, middle: 98, ring: 100, little: 100, spread: 0 } },
  { id: 'point', label: 'Указ.', labelEn: 'Point', state: { thumb: 62, index: 3, middle: 92, ring: 96, little: 98, spread: 0 } },
  { id: 'peace', label: 'Жест ✌️', labelEn: 'Peace ✌️', state: { thumb: 68, index: 3, middle: 3, ring: 94, little: 96, spread: 0.75 } },
  { id: 'grip', label: 'Хват', labelEn: 'Grip', state: { thumb: 55, index: 68, middle: 74, ring: 78, little: 82, spread: 0.05 } },
];

export interface VrmRigResult extends InteractivePoseRig {
  vrmVersion: '0.x' | '1.0' | 'static';
  title: string;
  author: string;
  estimatedHeads: number;
  recommendedDistance: number;
  isWidePair: boolean;
  applyPose: (pose: PoseState, autoClavicle: boolean, groundMode?: 'feet' | 'none') => void;
  setShading: (shadingMode: ShadingMode, gradTex: THREE.DataTexture, useOriginalTextures: boolean) => void;
  setHelpersVisible: (opts: { showPlumbLine: boolean; showTiltAxes: boolean; showHeadRuler: boolean }) => void;
  setHandGesture: (side: 'left' | 'right' | 'both', state: FingerCurlState) => void;
}

interface OriginalMeshEntry {
  mesh: THREE.Mesh;
  materials: Array<{ mat: THREE.Material; isEmptyCloth: boolean }>;
}

const DEG2RAD = THREE.MathUtils.DEG2RAD;

const OVERLAY_FACE_MATERIAL_RE = /facemouth|eyeiris|eyeline|eyebrow|eyelash|highlight/i;
const CLOTH_MATERIAL_RE = /onepiece.*cloth|_cloth\b/i;

function isOverlayFaceMaterial(name: string): boolean {
  return OVERLAY_FACE_MATERIAL_RE.test(name);
}

/** Checks if a VRoid baseColor map was erased to 100% transparent pixels so it stays invisible even in Gypsum mode */
function isTextureFullyTransparent(tex: THREE.Texture | null | undefined, matName: string): boolean {
  const img = tex?.image as (CanvasImageSource & { width?: number; height?: number }) | undefined;
  if (img && typeof img.width === 'number' && typeof img.height === 'number' && img.width > 0 && img.height > 0) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 24, 24);
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let maxAlpha = 0;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] > maxAlpha) maxAlpha = data[i];
        }
        return maxAlpha < 8;
      }
    } catch {
      // Ignore tainted/unreadable canvas states and fall back to name heuristic
    }
  }
  return CLOTH_MATERIAL_RE.test(matName);
}

function buildStyledMaterial(
  origMat: THREE.Material,
  isEmptyCloth: boolean,
  shadingMode: ShadingMode,
  gradTex: THREE.DataTexture,
  useOriginalTextures: boolean,
): THREE.Material {
  const matAny = origMat as THREE.MeshStandardMaterial & {
    map?: THREE.Texture | null;
    color?: THREE.Color;
  };
  const name = origMat.name || '';
  const hasTexture = Boolean(matAny.map);
  const keepTexture = useOriginalTextures && shadingMode !== 'gypsum' && hasTexture;

  if (isEmptyCloth || (!keepTexture && isOverlayFaceMaterial(name))) {
    // Hide erased VRoid cloth layers cleanly AND unlit mouth/eye cards in pure gypsum/untextured mode
    return new THREE.MeshBasicMaterial({
      visible: false,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
  }

  const baseHex = shadingMode === 'gypsum' ? '#d4dce8' : '#e4d5cb';
  const color = keepTexture ? 0xffffff : new THREE.Color(baseHex).getHex();

  if (shadingMode === 'cel') {
    return new THREE.MeshToonMaterial({
      color,
      map: keepTexture ? matAny.map ?? null : null,
      gradientMap: gradTex,
      alphaTest: keepTexture ? Math.max(origMat.alphaTest || 0, origMat.alphaTest > 0 || isOverlayFaceMaterial(name) ? 0.45 : 0) : 0,
      transparent: false,
      side: keepTexture ? origMat.side : THREE.FrontSide,
    });
  }

  if (shadingMode === 'gypsum') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.78,
      metalness: 0.02,
      side: THREE.FrontSide,
    });
  }

  return new THREE.MeshStandardMaterial({
    color,
    map: keepTexture ? matAny.map ?? null : null,
    roughness: 0.56,
    metalness: 0.03,
    alphaTest: keepTexture ? Math.max(origMat.alphaTest || 0, origMat.alphaTest > 0 || isOverlayFaceMaterial(name) ? 0.45 : 0) : 0,
    transparent: false,
    side: keepTexture ? origMat.side : THREE.FrontSide,
  });
}

/**
 * Loads a VRM 0.x / VRM 1.0 (or static GLB/glTF) mannequin using Three.js GLTFLoader,
 * normalizes its height to 1.75 units standing at y=0 facing +Z, and wires its
 * VRM Humanoid bones directly to AnimeMannequinStudio's PoseState & Step-0 guides.
 */
export async function loadVrmMannequin(
  url: string,
  shadingMode: ShadingMode,
  gradTex: THREE.DataTexture,
  useOriginalTextures: boolean,
): Promise<VrmRigResult> {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);

  const parserJson = (gltf.parser?.json ?? {}) as {
    extensions?: {
      VRM?: {
        meta?: { title?: string; author?: string };
        humanoid?: { humanBones?: Array<{ bone: string; node: number }> };
      };
      VRMC_vrm?: {
        meta?: { name?: string; authors?: string[] };
        humanoid?: { humanBones?: Record<string, { node: number }> };
      };
    };
  };

  const vrm0 = parserJson.extensions?.VRM;
  const vrm1 = parserJson.extensions?.VRMC_vrm;
  const vrmVersion: '0.x' | '1.0' | 'static' = vrm0 ? '0.x' : vrm1 ? '1.0' : 'static';
  const isVrm0 = vrmVersion === '0.x';

  const title = vrm0?.meta?.title || vrm1?.meta?.name || '';
  const author = vrm0?.meta?.author || vrm1?.meta?.authors?.[0] || '';

  const boneMap = new Map<string, THREE.Object3D>();
  const restQuats = new Map<string, THREE.Quaternion>();

  const resolveBones = async () => {
    const entries: Array<[string, number]> = [];
    if (vrm0?.humanoid?.humanBones) {
      for (const hb of vrm0.humanoid.humanBones) {
        if (hb && typeof hb.bone === 'string' && typeof hb.node === 'number') {
          entries.push([hb.bone, hb.node]);
        }
      }
    } else if (vrm1?.humanoid?.humanBones) {
      for (const [boneName, info] of Object.entries(vrm1.humanoid.humanBones)) {
        if (info && typeof info.node === 'number') {
          entries.push([boneName, info.node]);
        }
      }
    }

    await Promise.all(
      entries.map(async ([boneName, nodeIdx]) => {
        try {
          const obj = (await gltf.parser.getDependency('node', nodeIdx)) as THREE.Object3D | undefined;
          if (obj) {
            boneMap.set(boneName, obj);
            restQuats.set(boneName, obj.quaternion.clone());
          }
        } catch {
          // Ignore optional unresolvable auxiliary bones
        }
      }),
    );
  };

  await resolveBones();
  const isHumanoid = boneMap.has('hips') && (boneMap.has('spine') || boneMap.has('chest'));

  const root = new THREE.Group();
  const model = gltf.scene;

  // VRM 0.x models face -Z; rotate 180 deg around Y so the mannequin faces +Z (front camera)
  if (isVrm0) {
    model.rotation.y = Math.PI;
  }
  model.updateMatrixWorld(true);

  const rawBox = new THREE.Box3().setFromObject(model);
  const rawSize = rawBox.getSize(new THREE.Vector3());
  const TARGET_HEIGHT = 1.75;
  const normScale = TARGET_HEIGHT / Math.max(0.01, rawSize.y);

  model.scale.multiplyScalar(normScale);
  model.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(model);
  const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
  const scaledSize = scaledBox.getSize(new THREE.Vector3());
  const isWidePair = scaledSize.x > 1.8;
  const recommendedDistance = isWidePair ? Math.max(3.6, scaledSize.x * 1.25) : 2.75;
  model.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);
  model.updateMatrixWorld(true);

  root.add(model);

  // Estimate head-to-body ratio from head bone top vs total height
  let estimatedHeads = 6.8;
  const headBone = boneMap.get('head');
  if (headBone) {
    const headWorldPos = new THREE.Vector3();
    headBone.getWorldPosition(headWorldPos);
    const chinToCrown = Math.max(0.18, TARGET_HEIGHT - (headWorldPos.y - 0.04));
    estimatedHeads = Number(THREE.MathUtils.clamp(TARGET_HEIGHT / chinToCrown, 5.5, 8.2).toFixed(1));
  }

  // Capture original materials on all meshes cleanly before styling
  const meshEntries: OriginalMeshEntry[] = [];
  const createdMaterials = new Set<THREE.Material>();
  const extraGeos: THREE.BufferGeometry[] = [];
  const extraMats: THREE.Material[] = [];

  model.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.frustumCulled = false; // SkinnedMesh bounding box in rest T-pose can clip when posed
      const rawMats = Array.isArray(obj.material) ? [...obj.material] : [obj.material];
      const mats = rawMats.map((m) => {
        const mStd = m as THREE.MeshStandardMaterial & { map?: THREE.Texture | null };
        const isEmptyCloth = isHumanoid && CLOTH_MATERIAL_RE.test(m.name || '')
          ? isTextureFullyTransparent(mStd.map, m.name || '')
          : isHumanoid && mStd.map
            ? isTextureFullyTransparent(mStd.map, m.name || '')
            : false;
        return { mat: m, isEmptyCloth };
      });
      meshEntries.push({ mesh: obj, materials: mats });
    }
  });

  const applyShading = (mode: ShadingMode, gTex: THREE.DataTexture, keepTex: boolean) => {
    for (const entry of meshEntries) {
      const nextMats = entry.materials.map(({ mat: orig, isEmptyCloth }) => {
        const m = buildStyledMaterial(orig, isEmptyCloth, mode, gTex, keepTex);
        createdMaterials.add(m);
        return m;
      });
      if (entry.mesh.material && !Array.isArray(entry.mesh.material)) {
        if (createdMaterials.has(entry.mesh.material)) {
          entry.mesh.material.dispose();
          createdMaterials.delete(entry.mesh.material);
        }
      } else if (Array.isArray(entry.mesh.material)) {
        entry.mesh.material.forEach((m) => {
          if (createdMaterials.has(m)) {
            m.dispose();
            createdMaterials.delete(m);
          }
        });
      }
      entry.mesh.material = nextMats.length === 1 ? nextMats[0] : nextMats;
    }
  };

  applyShading(shadingMode, gradTex, useOriginalTextures);

  // ---------------- Step-0 Guides: Plumb Line, Tilt Axes, Head Ruler ----------------
  const hipsBone = boneMap.get('hips');
  const hipsRestPos = hipsBone ? hipsBone.position.clone() : new THREE.Vector3();

  const notchHost = boneMap.get('upperChest') || boneMap.get('chest') || boneMap.get('spine');
  const notchMarker = new THREE.Object3D();
  if (notchHost) {
    notchHost.add(notchMarker);
    // Slightly above upper chest toward suprasternal notch & forward toward sternum
    const zDir = isVrm0 ? -1 : 1;
    notchMarker.position.set(0, 0.11 / normScale, (0.085 * zDir) / normScale);
  }

  const plumbGroup = new THREE.Group();
  const plumbLineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0.005, 0),
    new THREE.Vector3(0, 1.45, 0),
  ]);
  extraGeos.push(plumbLineGeo);
  const plumbLineMat = new THREE.LineBasicMaterial({ color: 0xf43f5e });
  extraMats.push(plumbLineMat);
  const plumbLine = new THREE.Line(plumbLineGeo, plumbLineMat);
  plumbGroup.add(plumbLine);

  const plumbRingGeo = new THREE.RingGeometry(0.045, 0.075, 24);
  extraGeos.push(plumbRingGeo);
  const plumbRingMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide });
  extraMats.push(plumbRingMat);
  const plumbRing = new THREE.Mesh(plumbRingGeo, plumbRingMat);
  plumbRing.rotation.x = -Math.PI / 2;
  plumbRing.position.y = 0.005;
  plumbGroup.add(plumbRing);
  root.add(plumbGroup);

  // Shoulder & Pelvis tilt axis bars mounted directly on VRM chest & hips bones
  const tiltBarMeshes: THREE.Mesh[] = [];
  const pelvisBarMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const shoulderBarMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  extraMats.push(pelvisBarMat, shoulderBarMat);

  if (hipsBone) {
    const pelBarGeo = new THREE.CylinderGeometry(0.006 / normScale, 0.006 / normScale, 0.42 / normScale, 8);
    extraGeos.push(pelBarGeo);
    const pelBar = new THREE.Mesh(pelBarGeo, pelvisBarMat);
    pelBar.rotation.z = Math.PI / 2;
    hipsBone.add(pelBar);
    tiltBarMeshes.push(pelBar);
  }

  const shoulderHost = boneMap.get('upperChest') || boneMap.get('chest');
  if (shoulderHost) {
    const shBarGeo = new THREE.CylinderGeometry(0.006 / normScale, 0.006 / normScale, 0.48 / normScale, 8);
    extraGeos.push(shBarGeo);
    const shBar = new THREE.Mesh(shBarGeo, shoulderBarMat);
    shBar.rotation.z = Math.PI / 2;
    shBar.position.set(0, 0.095 / normScale, 0);
    shoulderHost.add(shBar);
    tiltBarMeshes.push(shBar);
  }

  const headRulerGroup = new THREE.Group();
  const rulerX = -0.48;
  const rulerMat = new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.7 });
  extraMats.push(rulerMat);
  const spineRulerGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(rulerX, 0, 0),
    new THREE.Vector3(rulerX, TARGET_HEIGHT, 0),
  ]);
  extraGeos.push(spineRulerGeo);
  headRulerGroup.add(new THREE.Line(spineRulerGeo, rulerMat));

  const headUnit = TARGET_HEIGHT / estimatedHeads;
  const maxTicks = Math.ceil(estimatedHeads);
  for (let i = 0; i <= maxTicks; i++) {
    const y = Math.min(TARGET_HEIGHT, i * headUnit);
    const tickGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(rulerX - 0.045, y, 0),
      new THREE.Vector3(rulerX + 0.075, y, 0),
    ]);
    extraGeos.push(tickGeo);
    headRulerGroup.add(new THREE.Line(tickGeo, rulerMat));
  }
  root.add(headRulerGroup);

  // 5-finger curl & spread posing per hand
  const applyHandGestureToSide = (side: 'left' | 'right', state: FingerCurlState) => {
    // VRM 0.x: left arm along -X, palm faces -Y -> +Z curls fingers inward toward palm
    const zSign = side === 'left' ? (isVrm0 ? 1 : -1) : isVrm0 ? -1 : 1;
    const ySign = side === 'left' ? (isVrm0 ? -1 : 1) : isVrm0 ? 1 : -1;
    const spread = state.spread ?? 0;

    const fingerConfigs: Array<{
      name: 'Index' | 'Middle' | 'Ring' | 'Little';
      curl: number;
      spreadAngle: number;
    }> = [
      { name: 'Index', curl: state.index, spreadAngle: 0.22 * spread },
      { name: 'Middle', curl: state.middle, spreadAngle: -0.06 * spread },
      { name: 'Ring', curl: state.ring, spreadAngle: -0.14 * spread },
      { name: 'Little', curl: state.little, spreadAngle: -0.24 * spread },
    ];

    const jointWeights = [1.22, 1.38, 0.95] as const;
    const joints = ['Proximal', 'Intermediate', 'Distal'] as const;
    const fEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    const fQuat = new THREE.Quaternion();

    for (const cfg of fingerConfigs) {
      const t = THREE.MathUtils.clamp(cfg.curl, 0, 100) / 100;
      joints.forEach((jName, ji) => {
        const bone = boneMap.get(`${side}${cfg.name}${jName}`);
        const rest = restQuats.get(`${side}${cfg.name}${jName}`);
        if (!bone || !rest) return;
        const zAngle = t * jointWeights[ji] * zSign;
        const yAngle = ji === 0 ? cfg.spreadAngle * ySign : 0;
        fEuler.set(0, yAngle, zAngle, 'YXZ');
        fQuat.setFromEuler(fEuler);
        bone.quaternion.copy(rest).multiply(fQuat);
      });
    }

    // Thumb folds inward across the palm (opposite Y sweep from outer side) and dips toward palm (+Z on left in VRM 0.x)
    const tThumb = THREE.MathUtils.clamp(state.thumb, 0, 100) / 100;
    const thumbYWeights = [0.55, 0.65, 0.6] as const;
    const thumbZWeights = [0.35, 0.25, 0.2] as const;
    joints.forEach((jName, ji) => {
      const bone = boneMap.get(`${side}Thumb${jName}`);
      const rest = restQuats.get(`${side}Thumb${jName}`);
      if (!bone || !rest) return;
      fEuler.set(0, -tThumb * thumbYWeights[ji] * ySign, tThumb * thumbZWeights[ji] * zSign, 'YXZ');
      fQuat.setFromEuler(fEuler);
      bone.quaternion.copy(rest).multiply(fQuat);
    });
  };

  const setHandGesture = (side: 'left' | 'right' | 'both', state: FingerCurlState) => {
    if (side === 'left' || side === 'both') applyHandGestureToSide('left', state);
    if (side === 'right' || side === 'both') applyHandGestureToSide('right', state);
  };

  setHandGesture('both', HAND_GESTURE_PRESETS[0].state);

  // Sole contact markers placed via worldToLocal at y=0 in normalized rest pose
  const soleMarkers: THREE.Object3D[] = [];
  const createSoleMarker = (boneName: string, zWorldOffset: number) => {
    const bone = boneMap.get(boneName);
    if (!bone) return;
    const wp = new THREE.Vector3();
    bone.getWorldPosition(wp);
    const floorWorld = new THREE.Vector3(wp.x, 0, wp.z + zWorldOffset);
    bone.worldToLocal(floorWorld);
    const marker = new THREE.Object3D();
    marker.position.copy(floorWorld);
    bone.add(marker);
    soleMarkers.push(marker);
  };
  createSoleMarker('leftFoot', -0.02);
  createSoleMarker('rightFoot', -0.02);
  createSoleMarker('leftToes', 0.03);
  createSoleMarker('rightToes', 0.03);

  // ---------------- Pose Solver (matching PoseState axes) ----------------
  const tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const tmpQuat = new THREE.Quaternion();
  const armDownQuat = new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0, 0, 1);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const xAxis = new THREE.Vector3(1, 0, 0);
  const worldPos = new THREE.Vector3();

  // For VRM 0.x (facing -Z): character X-pitch & Z-roll match -pitch and -roll relative to +Z model
  const s = isVrm0 ? -1 : 1;

  const rotateBoneEuler = (boneName: string, pitchDeg: number, yawDeg: number, rollDeg: number) => {
    const bone = boneMap.get(boneName);
    const rest = restQuats.get(boneName);
    if (!bone || !rest) return;
    tmpEuler.set(s * pitchDeg * DEG2RAD, yawDeg * DEG2RAD, s * rollDeg * DEG2RAD, 'YXZ');
    tmpQuat.setFromEuler(tmpEuler);
    bone.quaternion.copy(rest).multiply(tmpQuat);
  };

  const updateGuides = () => {
    root.updateMatrixWorld(true);
    if (notchHost) {
      notchMarker.getWorldPosition(worldPos);
    } else {
      worldPos.set(0, 1.45, 0);
    }
    const posAttr = plumbLine.geometry.attributes.position as THREE.BufferAttribute;
    posAttr.setXYZ(0, worldPos.x, 0.005, worldPos.z);
    posAttr.setXYZ(1, worldPos.x, worldPos.y, worldPos.z);
    posAttr.needsUpdate = true;
    plumbRing.position.set(worldPos.x, 0.005, worldPos.z);
  };

  const groundToFloor = () => {
    if (!hipsBone || soleMarkers.length === 0) {
      updateGuides();
      return;
    }
    root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const marker of soleMarkers) {
      marker.getWorldPosition(worldPos);
      if (worldPos.y < minY) minY = worldPos.y;
    }
    if (Number.isFinite(minY)) {
      hipsBone.position.y -= minY / normScale;
    }
    updateGuides();
  };

  const applyPoseRaw = (pose: PoseState, autoClavicle: boolean) => {
    if (!isHumanoid) return;

    if (hipsBone) {
      hipsBone.position.set(hipsRestPos.x, hipsRestPos.y + pose.pelvisY / normScale, hipsRestPos.z);
      rotateBoneEuler('hips', pose.pelvisPitch, pose.pelvisYaw, pose.pelvisRoll);
    }

    // Distribute torso bend between spine and chest (keeping upperChest clean for FK chest control)
    const hasChest = boneMap.has('chest');
    const hasSpine = boneMap.has('spine');
    if (hasSpine && hasChest) {
      rotateBoneEuler('spine', pose.spinePitch * 0.45, pose.spineYaw * 0.45, pose.spineRoll * 0.45);
      rotateBoneEuler('chest', pose.spinePitch * 0.55, pose.spineYaw * 0.55, pose.spineRoll * 0.55);
      rotateBoneEuler('upperChest', 0, 0, 0);
    } else if (hasSpine) {
      rotateBoneEuler('spine', pose.spinePitch, pose.spineYaw, pose.spineRoll);
    }

    if (boneMap.has('neck')) {
      rotateBoneEuler('neck', pose.headPitch * 0.35, pose.headYaw * 0.35, pose.headRoll * 0.35);
      rotateBoneEuler('head', pose.headPitch * 0.65, pose.headYaw * 0.65, pose.headRoll * 0.65);
    } else {
      rotateBoneEuler('head', pose.headPitch, pose.headYaw, pose.headRoll);
    }

    // Auto-clavicle elevation
    const lRaise = Math.max(0, pose.lShoulderRoll - 35, -pose.lShoulderPitch - 40);
    const rRaise = Math.max(0, -pose.rShoulderRoll - 35, -pose.rShoulderPitch - 40);

    const lClav = boneMap.get('leftShoulder');
    const lClavRest = restQuats.get('leftShoulder');
    if (lClav && lClavRest) {
      const lift = autoClavicle ? Math.min(24, lRaise * 0.25) * DEG2RAD : 0;
      lClav.quaternion.copy(lClavRest).multiply(tmpQuat.setFromAxisAngle(zAxis, s * lift));
    }

    const rClav = boneMap.get('rightShoulder');
    const rClavRest = restQuats.get('rightShoulder');
    if (rClav && rClavRest) {
      const lift = autoClavicle ? Math.min(24, rRaise * 0.25) * DEG2RAD : 0;
      rClav.quaternion.copy(rClavRest).multiply(tmpQuat.setFromAxisAngle(zAxis, -s * lift));
    }

    // Upper arms: drop from T-pose to -Y first, then apply PoseState rotation
    const lUpper = boneMap.get('leftUpperArm');
    const lUpperRest = restQuats.get('leftUpperArm');
    if (lUpper && lUpperRest) {
      armDownQuat.setFromAxisAngle(zAxis, -s * (Math.PI / 2));
      tmpEuler.set(
        s * pose.lShoulderPitch * DEG2RAD,
        pose.lShoulderYaw * DEG2RAD,
        s * pose.lShoulderRoll * DEG2RAD,
        'YXZ',
      );
      tmpQuat.setFromEuler(tmpEuler);
      lUpper.quaternion.copy(lUpperRest).multiply(tmpQuat).multiply(armDownQuat);
    }

    const rUpper = boneMap.get('rightUpperArm');
    const rUpperRest = restQuats.get('rightUpperArm');
    if (rUpper && rUpperRest) {
      armDownQuat.setFromAxisAngle(zAxis, s * (Math.PI / 2));
      tmpEuler.set(
        s * pose.rShoulderPitch * DEG2RAD,
        pose.rShoulderYaw * DEG2RAD,
        s * pose.rShoulderRoll * DEG2RAD,
        'YXZ',
      );
      tmpQuat.setFromEuler(tmpEuler);
      rUpper.quaternion.copy(rUpperRest).multiply(tmpQuat).multiply(armDownQuat);
    }

    // Elbows
    const lLower = boneMap.get('leftLowerArm');
    const lLowerRest = restQuats.get('leftLowerArm');
    if (lLower && lLowerRest) {
      lLower.quaternion.copy(lLowerRest).multiply(tmpQuat.setFromAxisAngle(yAxis, -pose.lElbow * DEG2RAD));
    }

    const rLower = boneMap.get('rightLowerArm');
    const rLowerRest = restQuats.get('rightLowerArm');
    if (rLower && rLowerRest) {
      rLower.quaternion.copy(rLowerRest).multiply(tmpQuat.setFromAxisAngle(yAxis, pose.rElbow * DEG2RAD));
    }

    // Reset hands cleanly when applying a preset
    (['leftHand', 'rightHand'] as const).forEach((hName) => {
      const hb = boneMap.get(hName);
      const hr = restQuats.get(hName);
      if (hb && hr) hb.quaternion.copy(hr);
    });

    // Legs & Feet
    rotateBoneEuler('leftUpperLeg', pose.lHipPitch, pose.lHipYaw, pose.lHipRoll);
    const lKnee = boneMap.get('leftLowerLeg');
    const lKneeRest = restQuats.get('leftLowerLeg');
    if (lKnee && lKneeRest) {
      lKnee.quaternion.copy(lKneeRest).multiply(tmpQuat.setFromAxisAngle(xAxis, s * pose.lKnee * DEG2RAD));
    }
    const lFoot = boneMap.get('leftFoot');
    const lFootRest = restQuats.get('leftFoot');
    if (lFoot && lFootRest) {
      lFoot.quaternion.copy(lFootRest).multiply(tmpQuat.setFromAxisAngle(xAxis, s * pose.lAnkle * DEG2RAD));
    }

    rotateBoneEuler('rightUpperLeg', pose.rHipPitch, pose.rHipYaw, pose.rHipRoll);
    const rKnee = boneMap.get('rightLowerLeg');
    const rKneeRest = restQuats.get('rightLowerLeg');
    if (rKnee && rKneeRest) {
      rKnee.quaternion.copy(rKneeRest).multiply(tmpQuat.setFromAxisAngle(xAxis, s * pose.rKnee * DEG2RAD));
    }
    const rFoot = boneMap.get('rightFoot');
    const rFootRest = restQuats.get('rightFoot');
    if (rFoot && rFootRest) {
      rFoot.quaternion.copy(rFootRest).multiply(tmpQuat.setFromAxisAngle(xAxis, s * pose.rAnkle * DEG2RAD));
    }
  };

  // Capture calm standing quaternions so resetting a single arm/joint returns to natural relaxed pose
  const standingQuats = new Map<string, THREE.Quaternion>();
  applyPoseRaw(DEFAULT_POSE, true);
  groundToFloor();
  const hipsStandingPos = hipsBone ? hipsBone.position.clone() : new THREE.Vector3();
  for (const [bName, obj] of boneMap.entries()) {
    standingQuats.set(bName, obj.quaternion.clone());
  }

  const applyPose = (pose: PoseState, autoClavicle: boolean, groundMode: 'feet' | 'none' = 'feet') => {
    applyPoseRaw(pose, autoClavicle);
    if (groundMode === 'feet') {
      groundToFloor();
    } else {
      updateGuides();
    }
  };

  const resolveEditableBoneName = (id: EditableJointId): string => {
    if (id === 'chest' && !boneMap.has('chest') && boneMap.has('upperChest')) return 'upperChest';
    return id;
  };

  const getJointObject = (id: EditableJointId): THREE.Object3D | null => {
    return boneMap.get(resolveEditableBoneName(id)) ?? null;
  };

  const getAvailableJoints = (): EditableJointId[] => {
    return EDITABLE_JOINTS.map((j) => j.id).filter((id) => getJointObject(id) !== null);
  };

  // VRM rest bones have aligned local axes across L/R, so mirroring mirrors Y and Z components around YZ plane
  const mirrorQuat = (q: THREE.Quaternion) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);

  const MIDLINE_BONES = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head'];
  const SIDE_PAIRS: Array<[EditableJointId, EditableJointId]> = [
    ['leftShoulder', 'rightShoulder'],
    ['leftUpperArm', 'rightUpperArm'],
    ['leftLowerArm', 'rightLowerArm'],
    ['leftHand', 'rightHand'],
    ['leftUpperLeg', 'rightUpperLeg'],
    ['leftLowerLeg', 'rightLowerLeg'],
    ['leftFoot', 'rightFoot'],
  ];

  const mirrorCurrentPose = () => {
    if (hipsBone) {
      hipsBone.position.x = hipsRestPos.x - (hipsBone.position.x - hipsRestPos.x);
    }
    for (const bName of MIDLINE_BONES) {
      const bone = boneMap.get(bName);
      if (bone) bone.quaternion.copy(mirrorQuat(bone.quaternion));
    }
    for (const [lId, rId] of SIDE_PAIRS) {
      const lb = boneMap.get(lId);
      const rb = boneMap.get(rId);
      if (lb && rb) {
        const lCopy = lb.quaternion.clone();
        const rCopy = rb.quaternion.clone();
        lb.quaternion.copy(mirrorQuat(rCopy));
        rb.quaternion.copy(mirrorQuat(lCopy));
      }
    }
    updateGuides();
  };

  const mirrorSelectedSide = (id: EditableJointId) => {
    const meta = EDITABLE_JOINTS.find((j) => j.id === id);
    if (!meta?.mirrorPair) return;
    const src = getJointObject(id);
    const dst = getJointObject(meta.mirrorPair);
    if (!src || !dst) return;
    dst.quaternion.copy(mirrorQuat(src.quaternion));
    updateGuides();
  };

  const resetJoint = (id: EditableJointId) => {
    const bName = resolveEditableBoneName(id);
    const bone = boneMap.get(bName);
    const standQ = standingQuats.get(bName) ?? restQuats.get(bName);
    if (bone && standQ) {
      bone.quaternion.copy(standQ);
    }
    if (id === 'hips' && hipsBone) {
      hipsBone.position.copy(hipsStandingPos);
      groundToFloor();
    } else {
      updateGuides();
    }
  };

  const captureSnapshot = (): PoseSnapshot => {
    const quats: Record<string, [number, number, number, number]> = {};
    for (const [bName, obj] of boneMap.entries()) {
      const q = obj.quaternion;
      quats[bName] = [q.x, q.y, q.z, q.w];
    }
    const hp = hipsBone ? hipsBone.position : hipsRestPos;
    return {
      hipsPos: [hp.x, hp.y, hp.z],
      quats,
    };
  };

  const restoreSnapshot = (snap: PoseSnapshot) => {
    if (hipsBone) {
      hipsBone.position.set(snap.hipsPos[0], snap.hipsPos[1], snap.hipsPos[2]);
    }
    for (const [bName, obj] of boneMap.entries()) {
      const q = snap.quats[bName];
      if (q) obj.quaternion.set(q[0], q[1], q[2], q[3]);
    }
    updateGuides();
  };

  const clampInvRest = new THREE.Quaternion();
  const clampDeltaQ = new THREE.Quaternion();
  const clampEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  const clampJointRotation = (id: EditableJointId): boolean => {
    const limits = getVrmJointLimits(id, isVrm0);
    if (!limits) return false;
    const bName = resolveEditableBoneName(id);
    const bone = boneMap.get(bName);
    const rest = restQuats.get(bName);
    if (!bone || !rest) return false;

    clampInvRest.copy(rest).invert();
    clampDeltaQ.copy(clampInvRest).multiply(bone.quaternion);
    clampEuler.setFromQuaternion(clampDeltaQ, 'YXZ');

    const degX = THREE.MathUtils.radToDeg(clampEuler.x);
    const degY = THREE.MathUtils.radToDeg(clampEuler.y);
    const degZ = THREE.MathUtils.radToDeg(clampEuler.z);

    const cx = THREE.MathUtils.clamp(degX, limits.x[0], limits.x[1]);
    const cy = THREE.MathUtils.clamp(degY, limits.y[0], limits.y[1]);
    const cz = THREE.MathUtils.clamp(degZ, limits.z[0], limits.z[1]);

    const radX = cx * DEG2RAD;
    const radY = cy * DEG2RAD;
    const radZ = cz * DEG2RAD;

    if (
      Math.abs(radX - clampEuler.x) > 1e-4 ||
      Math.abs(radY - clampEuler.y) > 1e-4 ||
      Math.abs(radZ - clampEuler.z) > 1e-4
    ) {
      clampEuler.set(radX, radY, radZ, 'YXZ');
      clampDeltaQ.setFromEuler(clampEuler);
      bone.quaternion.copy(rest).multiply(clampDeltaQ);
      return true;
    }
    return false;
  };

  const solveTwoBoneIK = (limb: IkLimbId, targetWorldPos: THREE.Vector3, poleSwivelDeg = 0) => {
    const isLeg = limb === 'leftFoot' || limb === 'rightFoot';
    const isLeft = limb === 'leftHand' || limb === 'leftFoot';
    const upperName: EditableJointId =
      limb === 'leftHand'
        ? 'leftUpperArm'
        : limb === 'rightHand'
          ? 'rightUpperArm'
          : limb === 'leftFoot'
            ? 'leftUpperLeg'
            : 'rightUpperLeg';
    const midName: EditableJointId =
      limb === 'leftHand'
        ? 'leftLowerArm'
        : limb === 'rightHand'
          ? 'rightLowerArm'
          : limb === 'leftFoot'
            ? 'leftLowerLeg'
            : 'rightLowerLeg';
    const upper = boneMap.get(upperName);
    const mid = boneMap.get(midName);
    const end = boneMap.get(limb);
    const anchorBone = isLeg ? hipsBone : boneMap.get('chest') || boneMap.get('spine') || hipsBone;
    if (!upper || !mid || !end || !anchorBone) return;

    solveAnalyticalTwoBoneIK(
      root,
      {
        upper,
        mid,
        end,
        isLeg,
        isLeft,
        anchorBone,
        // In VRM 0.x character local space: forward is -Z, character left is -X
        anchorLocalForward: new THREE.Vector3(0, 0, isVrm0 ? -1 : 1),
        anchorLocalLeft: new THREE.Vector3(isVrm0 ? -1 : 1, 0, 0),
      },
      targetWorldPos,
      poleSwivelDeg,
    );
    updateGuides();
  };

  const setHelpersVisible = (opts: {
    showPlumbLine: boolean;
    showTiltAxes: boolean;
    showHeadRuler: boolean;
  }) => {
    plumbGroup.visible = isHumanoid && opts.showPlumbLine;
    headRulerGroup.visible = !isWidePair && opts.showHeadRuler;
    tiltBarMeshes.forEach((m) => {
      m.visible = isHumanoid && opts.showTiltAxes;
    });
  };

  return {
    root,
    isHumanoid,
    vrmVersion,
    title,
    author,
    estimatedHeads,
    recommendedDistance,
    isWidePair,
    applyPose,
    getJointObject,
    getAvailableJoints,
    resetJoint,
    mirrorCurrentPose,
    mirrorSelectedSide,
    groundToFloor,
    solveTwoBoneIK,
    captureSnapshot,
    restoreSnapshot,
    clampJointRotation,
    updateGuides,
    setShading: applyShading,
    setHelpersVisible,
    setHandGesture,
    dispose: () => {
      createdMaterials.forEach((m) => m.dispose());
      createdMaterials.clear();
      extraGeos.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      model.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
        }
      });
    },
  };
}
