import * as THREE from 'three';
import { ShadingMode, makeShadedMaterial } from './toonMaterials';
import {
  EDITABLE_JOINTS,
  EditableJointId,
  IkLimbId,
  InteractivePoseRig,
  PoseSnapshot,
} from './poseEditorTypes';
import { solveAnalyticalTwoBoneIK } from './twoBoneIK';

export type BodyTypePreset = 'teen' | 'ikemen' | 'athletic' | 'androgynous';
export type MannequinLayerMode = 'skeleton_blocks' | 'anime_volumes' | 'xray_combo';

export interface BodyTypeSpec {
  id: BodyTypePreset;
  label: string;
  labelEn?: string;
  heads: number;
  desc: string;
  descEn?: string;
  headScale: number;
  shoulderHalf: number;
  chestWidth: number;
  chestDepth: number;
  waistWidth: number;
  pelvisWidth: number;
  pelvisDepth: number;
  torsoLen: number;
  armRadius: number;
  armLen: number;
  thighRadius: number;
  thighLen: number;
  calfRadius: number;
  shinLen: number;
  pecBulk: number;
}

export const BODY_TYPES: Record<BodyTypePreset, BodyTypeSpec> = {
  teen: {
    id: 'teen',
    label: 'Подросток (5.8 голов)',
    heads: 5.8,
    desc: 'Компактный подростковый силуэт: чуть крупнее голова, узкие плечи, поджарые конечности.',
    headScale: 1.08,
    shoulderHalf: 0.19,
    chestWidth: 0.145,
    chestDepth: 0.105,
    waistWidth: 0.11,
    pelvisWidth: 0.135,
    pelvisDepth: 0.095,
    torsoLen: 0.44,
    armRadius: 0.041,
    armLen: 0.25,
    thighRadius: 0.068,
    thighLen: 0.36,
    calfRadius: 0.048,
    shinLen: 0.36,
    pecBulk: 0.65,
  },
  ikemen: {
    id: 'ikemen',
    label: 'Поджарый бисёнен (6.8 голов)',
    heads: 6.8,
    desc: 'Классический сёнэн/бисёнен: V-образный торс, читаемые ключицы и узкая талия — идеален для Чары-подростка.',
    headScale: 0.96,
    shoulderHalf: 0.225,
    chestWidth: 0.17,
    chestDepth: 0.118,
    waistWidth: 0.12,
    pelvisWidth: 0.145,
    pelvisDepth: 0.105,
    torsoLen: 0.50,
    armRadius: 0.047,
    armLen: 0.29,
    thighRadius: 0.076,
    thighLen: 0.43,
    calfRadius: 0.053,
    shinLen: 0.43,
    pecBulk: 1.0,
  },
  athletic: {
    id: 'athletic',
    label: 'Крупный атлет / Качок (7.5 голов)',
    heads: 7.5,
    desc: 'Широкие плечи, мощные дельты, выраженная грудь и массивные бёдра (сэйнэн / экшен).',
    headScale: 0.90,
    shoulderHalf: 0.265,
    chestWidth: 0.205,
    chestDepth: 0.138,
    waistWidth: 0.142,
    pelvisWidth: 0.16,
    pelvisDepth: 0.115,
    torsoLen: 0.55,
    armRadius: 0.060,
    armLen: 0.32,
    thighRadius: 0.092,
    thighLen: 0.46,
    calfRadius: 0.063,
    shinLen: 0.46,
    pecBulk: 1.45,
  },
  androgynous: {
    id: 'androgynous',
    label: 'Мягкий / Андрогинный (6.3 головы)',
    heads: 6.3,
    desc: 'Сбалансированные плечи и таз, мягкий изгиб талии и плавные линии конечностей.',
    headScale: 1.0,
    shoulderHalf: 0.195,
    chestWidth: 0.15,
    chestDepth: 0.11,
    waistWidth: 0.112,
    pelvisWidth: 0.155,
    pelvisDepth: 0.108,
    torsoLen: 0.47,
    armRadius: 0.043,
    armLen: 0.27,
    thighRadius: 0.078,
    thighLen: 0.40,
    calfRadius: 0.051,
    shinLen: 0.40,
    pecBulk: 0.72,
  },
};

export interface PoseState {
  pelvisY: number;
  pelvisPitch: number;
  pelvisYaw: number;
  pelvisRoll: number;
  spinePitch: number;
  spineYaw: number;
  spineRoll: number;
  headPitch: number;
  headYaw: number;
  headRoll: number;
  lShoulderPitch: number;
  lShoulderRoll: number;
  lShoulderYaw: number;
  lElbow: number;
  rShoulderPitch: number;
  rShoulderRoll: number;
  rShoulderYaw: number;
  rElbow: number;
  lHipPitch: number;
  lHipRoll: number;
  lHipYaw: number;
  lKnee: number;
  lAnkle: number;
  rHipPitch: number;
  rHipRoll: number;
  rHipYaw: number;
  rKnee: number;
  rAnkle: number;
}

export const DEFAULT_POSE: PoseState = {
  pelvisY: 0,
  pelvisPitch: 0,
  pelvisYaw: 0,
  pelvisRoll: 0,
  spinePitch: 0,
  spineYaw: 0,
  spineRoll: 0,
  headPitch: 0,
  headYaw: 0,
  headRoll: 0,
  lShoulderPitch: 2,
  lShoulderRoll: 12,
  lShoulderYaw: 0,
  lElbow: 10,
  rShoulderPitch: 2,
  rShoulderRoll: -12,
  rShoulderYaw: 0,
  rElbow: 10,
  lHipPitch: 0,
  lHipRoll: 3,
  lHipYaw: 4,
  lKnee: 3,
  lAnkle: 0,
  rHipPitch: 0,
  rHipRoll: -3,
  rHipYaw: -4,
  rKnee: 3,
  rAnkle: 0,
};

export const T_POSE: PoseState = {
  pelvisY: 0,
  pelvisPitch: 0,
  pelvisYaw: 0,
  pelvisRoll: 0,
  spinePitch: 0,
  spineYaw: 0,
  spineRoll: 0,
  headPitch: 0,
  headYaw: 0,
  headRoll: 0,
  lShoulderPitch: 0,
  lShoulderRoll: 90,
  lShoulderYaw: 0,
  lElbow: 0,
  rShoulderPitch: 0,
  rShoulderRoll: -90,
  rShoulderYaw: 0,
  rElbow: 0,
  lHipPitch: 0,
  lHipRoll: 0,
  lHipYaw: 0,
  lKnee: 0,
  lAnkle: 0,
  rHipPitch: 0,
  rHipRoll: 0,
  rHipYaw: 0,
  rKnee: 0,
  rAnkle: 0,
};

export interface PosePreset {
  id: string;
  label: string;
  labelEn: string;
  groundMode?: 'feet' | 'none';
  pose: PoseState;
}

export const POSE_PRESETS: PosePreset[] = [
  {
    id: 'standing',
    label: 'Базовая стойка',
    labelEn: 'Base Stance',
    groundMode: 'feet',
    pose: DEFAULT_POSE,
  },
  {
    id: 't_pose',
    label: 'T-поза',
    labelEn: 'T-Pose',
    groundMode: 'feet',
    pose: T_POSE,
  },
];

export interface RigBuildResult extends InteractivePoseRig {
  applyPose: (pose: PoseState, autoClavicle: boolean, groundMode?: 'feet' | 'none') => void;
}

function makeTaperedLimb(
  rTop: number,
  rMid: number,
  rBot: number,
  length: number,
  radialSegs = 14,
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(rTop, rBot, length, radialSegs, 8);
  geo.translate(0, -length / 2, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = Math.min(1, Math.max(0, -y / length));
    // Asymmetric organic bulge around t = 0.28..0.38
    const bulge = Math.sin(Math.PI * Math.pow(t, 0.72));
    const scaleXZ = 1 + (rMid / Math.max(0.001, (rTop + rBot) / 2) - 1) * bulge * 0.55;
    pos.setX(i, pos.getX(i) * scaleXZ);
    pos.setZ(i, pos.getZ(i) * (0.9 + 0.14 * bulge));
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildAnimeRig(
  spec: BodyTypeSpec,
  layerMode: MannequinLayerMode,
  shadingMode: ShadingMode,
  gradientTex: THREE.DataTexture,
  options: {
    showPlumbLine: boolean;
    showTiltAxes: boolean;
    showHeadRuler: boolean;
  },
): RigBuildResult {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const showSkel = layerMode === 'skeleton_blocks' || layerMode === 'xray_combo';
  const showVol = layerMode === 'anime_volumes' || layerMode === 'xray_combo';
  const volTransparent = layerMode === 'xray_combo';

  const skelMat = trackMat(
    makeShadedMaterial('#e5d6b6', shadingMode, gradientTex, {
      roughness: 0.65,
      gypsumHex: '#dce0e8',
    }),
  );
  const darkJointMat = trackMat(
    makeShadedMaterial('#5c6b84', shadingMode, gradientTex, {
      roughness: 0.5,
      gypsumHex: '#64748b',
    }),
  );
  const landmarkCyanMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  const landmarkAmberMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
  const landmarkEmeraldMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x34d399 }));

  const volMat = trackMat(
    makeShadedMaterial('#d6c6bb', shadingMode, gradientTex, {
      roughness: 0.52,
      transparent: volTransparent,
      opacity: volTransparent ? 0.42 : 1,
      gypsumHex: '#cfd6e2',
    }),
  );

  const addMesh = (
    parent: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    isVol = false,
  ): THREE.Mesh => {
    const m = new THREE.Mesh(trackGeo(geo), mat);
    if (isVol && volTransparent) {
      m.renderOrder = 2;
    } else if (!isVol && layerMode === 'xray_combo') {
      m.renderOrder = 1;
    }
    parent.add(m);
    return m;
  };

  // Base standing hip height
  const legHeight = spec.thighLen + spec.shinLen + 0.06;
  const pelvisCenterY = legHeight;

  const figureGroup = new THREE.Group();
  root.add(figureGroup);

  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, pelvisCenterY, 0);
  figureGroup.add(pelvisPivot);

  // ---------------- PELVIS ----------------
  if (showSkel) {
    // Pelvis bucket/butterfly block tilted ~12 deg forward
    const pelvBucket = addMesh(
      pelvisPivot,
      new THREE.CylinderGeometry(spec.pelvisWidth, spec.pelvisWidth * 0.62, 0.16, 8),
      skelMat,
    );
    pelvBucket.scale.set(1.0, 1, spec.pelvisDepth / spec.pelvisWidth);
    pelvBucket.rotation.x = THREE.MathUtils.degToRad(12);

    // Sacrum triangle on the back
    const sacrum = addMesh(pelvisPivot, new THREE.ConeGeometry(0.055, 0.11, 4), darkJointMat);
    sacrum.position.set(0, 0.01, -spec.pelvisDepth * 0.85);
    sacrum.rotation.z = Math.PI;
    sacrum.rotation.y = Math.PI / 4;

    // ASIS landmark dots (front hip corners)
    [-1, 1].forEach((side) => {
      const asis = addMesh(pelvisPivot, new THREE.SphereGeometry(0.016, 10, 10), landmarkAmberMat);
      asis.position.set(side * spec.pelvisWidth * 0.86, 0.065, spec.pelvisDepth * 0.72);
    });
  }

  if (showVol) {
    const pelvVol = addMesh(
      pelvisPivot,
      new THREE.SphereGeometry(spec.pelvisWidth, 16, 14),
      volMat,
      true,
    );
    pelvVol.scale.set(1.03, 0.66, (spec.pelvisDepth * 1.15) / spec.pelvisWidth);

    // Glute volumes (back)
    [-1, 1].forEach((side) => {
      const glute = addMesh(
        pelvisPivot,
        new THREE.SphereGeometry(spec.thighRadius * 0.96, 14, 12),
        volMat,
        true,
      );
      glute.position.set(side * spec.pelvisWidth * 0.48, -0.02, -spec.pelvisDepth * 0.62);
      glute.scale.set(0.95, 1.05, 0.92);
    });
  }

  // Pelvis counter-tilt axis bar
  if (options.showTiltAxes) {
    const pelvBar = addMesh(
      pelvisPivot,
      new THREE.CylinderGeometry(0.006, 0.006, spec.pelvisWidth * 2.9, 8),
      landmarkAmberMat,
    );
    pelvBar.rotation.z = Math.PI / 2;
    pelvBar.position.set(0, 0.06, 0);
  }

  // ---------------- SPINE / THORAX ----------------
  const spinePivot = new THREE.Group();
  spinePivot.position.set(0, 0.09, -0.01);
  pelvisPivot.add(spinePivot);

  const lumbarLen = spec.torsoLen * 0.36;
  const ribH = spec.torsoLen * 0.62;

  if (showSkel) {
    // Lumbar spine rod
    const spineRod = addMesh(
      spinePivot,
      new THREE.CylinderGeometry(0.022, 0.026, lumbarLen + 0.14, 10),
      darkJointMat,
    );
    spineRod.position.set(0, (lumbarLen + 0.06) / 2, -0.03);
  }

  if (showVol) {
    // Abdomen / Obliques cylinder wrapping down into pelvis
    const waistGeo = new THREE.CylinderGeometry(
      spec.chestWidth * 0.78,
      spec.waistWidth * 0.95,
      lumbarLen + 0.06,
      14,
    );
    const waistMesh = addMesh(spinePivot, waistGeo, volMat, true);
    waistMesh.position.set(0, lumbarLen * 0.48, 0);
    waistMesh.scale.set(1, 1, (spec.chestDepth * 0.88) / (spec.chestWidth * 0.78));
  }

  const thoraxPivot = new THREE.Group();
  thoraxPivot.position.set(0, lumbarLen, 0);
  spinePivot.add(thoraxPivot);

  if (showSkel) {
    // Ribcage "Cut Egg" tilted slightly back (~8 deg)
    const ribEgg = addMesh(
      thoraxPivot,
      new THREE.SphereGeometry(spec.chestWidth, 16, 14),
      skelMat,
    );
    ribEgg.position.set(0, ribH * 0.52, 0);
    ribEgg.scale.set(1.0, (ribH * 0.58) / spec.chestWidth, spec.chestDepth / spec.chestWidth);
    ribEgg.rotation.x = THREE.MathUtils.degToRad(-8);

    // Sternum vertical line + costal arch indicator
    const sternum = addMesh(
      thoraxPivot,
      new THREE.BoxGeometry(0.022, ribH * 0.62, 0.018),
      darkJointMat,
    );
    sternum.position.set(0, ribH * 0.62, spec.chestDepth * 0.92);
    sternum.rotation.x = THREE.MathUtils.degToRad(-8);

    // Costal arch V bars
    [-1, 1].forEach((side) => {
      const arch = addMesh(
        thoraxPivot,
        new THREE.CylinderGeometry(0.008, 0.008, spec.chestWidth * 0.85, 8),
        landmarkCyanMat,
      );
      arch.position.set(side * spec.chestWidth * 0.34, ribH * 0.24, spec.chestDepth * 0.86);
      arch.rotation.z = side * THREE.MathUtils.degToRad(54);
    });
  }

  if (showVol) {
    // Sculpted upper torso + V-taper lats
    const ribVol = addMesh(
      thoraxPivot,
      new THREE.CylinderGeometry(spec.chestWidth * 1.06, spec.waistWidth * 1.02, ribH * 1.05, 16),
      volMat,
      true,
    );
    ribVol.position.set(0, ribH * 0.52, 0);
    ribVol.scale.set(1, 1, spec.chestDepth / spec.chestWidth);

    // Male anime pectorals (angled wedge-plates)
    [-1, 1].forEach((side) => {
      const pec = addMesh(
        thoraxPivot,
        new THREE.BoxGeometry(spec.chestWidth * 0.82, ribH * 0.32, 0.045 * spec.pecBulk),
        volMat,
        true,
      );
      pec.position.set(side * spec.chestWidth * 0.44, ribH * 0.66, spec.chestDepth * 0.84);
      pec.rotation.y = -side * THREE.MathUtils.degToRad(16);
      pec.rotation.z = side * THREE.MathUtils.degToRad(6);
    });
  }

  // Suprasternal notch marker (anchor for Plumb Line!)
  const notchMarker = new THREE.Object3D();
  notchMarker.position.set(0, ribH * 0.98, spec.chestDepth * 0.68);
  thoraxPivot.add(notchMarker);

  if (options.showTiltAxes) {
    const shBar = addMesh(
      thoraxPivot,
      new THREE.CylinderGeometry(0.006, 0.006, spec.shoulderHalf * 2.45, 8),
      landmarkCyanMat,
    );
    shBar.rotation.z = Math.PI / 2;
    shBar.position.set(0, ribH * 0.92, 0);
  }

  // ---------------- NECK & HEAD ----------------
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, ribH * 0.96, -0.01);
  thoraxPivot.add(neckPivot);

  const neckLen = 0.085 * spec.headScale;
  const neckMesh = addMesh(
    neckPivot,
    new THREE.CylinderGeometry(0.038 * spec.headScale, 0.046 * spec.headScale, neckLen, 12),
    showVol ? volMat : skelMat,
    showVol,
  );
  neckMesh.position.set(0, neckLen * 0.45, 0.01);
  neckMesh.rotation.x = THREE.MathUtils.degToRad(10);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, neckLen * 0.9, 0.02);
  neckPivot.add(headPivot);

  const hs = spec.headScale;
  const headMat = showVol ? volMat : skelMat;
  // Cranial sphere
  const cranium = addMesh(headPivot, new THREE.SphereGeometry(0.095 * hs, 16, 14), headMat, showVol);
  cranium.position.set(0, 0.135 * hs, 0);
  cranium.scale.set(0.88, 1.0, 0.98);

  // Anime tapered chin/jaw wedge
  const jaw = addMesh(headPivot, new THREE.ConeGeometry(0.072 * hs, 0.125 * hs, 6), headMat, showVol);
  jaw.position.set(0, 0.068 * hs, 0.022 * hs);
  jaw.rotation.x = Math.PI;
  jaw.scale.set(0.95, 1, 0.85);

  // Eye-line & center-line orientation rings on anime head
  const browRing = addMesh(
    headPivot,
    new THREE.TorusGeometry(0.088 * hs, 0.003, 6, 24),
    landmarkCyanMat,
  );
  browRing.position.set(0, 0.115 * hs, 0.008 * hs);
  browRing.rotation.x = Math.PI / 2;

  const centerRing = addMesh(
    headPivot,
    new THREE.TorusGeometry(0.092 * hs, 0.003, 6, 24),
    landmarkAmberMat,
  );
  centerRing.position.set(0, 0.12 * hs, 0.005 * hs);
  centerRing.rotation.y = Math.PI / 2;

  // ---------------- CLAVICLES + ARMS ----------------
  interface ArmRig {
    claviclePivot: THREE.Group;
    shoulderPivot: THREE.Group;
    elbowPivot: THREE.Group;
    handPivot: THREE.Group;
  }

  const buildArm = (side: -1 | 1): ArmRig => {
    const claviclePivot = new THREE.Group();
    claviclePivot.position.set(side * 0.02, ribH * 0.92, spec.chestDepth * 0.45);
    thoraxPivot.add(claviclePivot);

    const clavLen = spec.shoulderHalf - 0.02;
    if (showSkel) {
      const clav = addMesh(
        claviclePivot,
        new THREE.CylinderGeometry(0.011, 0.013, clavLen, 8),
        skelMat,
      );
      clav.rotation.z = -side * Math.PI / 2;
      clav.position.set(side * (clavLen / 2), 0.008, -0.02);

      // Scapula plate behind ribcage
      const scap = addMesh(
        claviclePivot,
        new THREE.BoxGeometry(0.085, 0.13, 0.014),
        darkJointMat,
      );
      scap.position.set(side * (clavLen * 0.58), -0.075, -spec.chestDepth * 1.32);
      scap.rotation.y = side * THREE.MathUtils.degToRad(22);

      const acroDot = addMesh(claviclePivot, new THREE.SphereGeometry(0.016, 10, 10), landmarkCyanMat);
      acroDot.position.set(side * clavLen, 0.01, -0.04);
    }

    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * clavLen, -0.015, -0.045);
    claviclePivot.add(shoulderPivot);

    // Deltoid cap
    if (showVol) {
      const delt = addMesh(
        shoulderPivot,
        new THREE.SphereGeometry(spec.armRadius * 1.32, 14, 12),
        volMat,
        true,
      );
      delt.scale.set(1.0, 1.35, 1.05);
      delt.position.set(0, -spec.armRadius * 0.55, 0);
    }

    // Upper Arm
    const upperGeo = makeTaperedLimb(spec.armRadius * 1.06, spec.armRadius * 1.18, spec.armRadius * 0.85, spec.armLen);
    addMesh(shoulderPivot, upperGeo, showVol ? volMat : skelMat, showVol);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, -spec.armLen, 0);
    shoulderPivot.add(elbowPivot);

    if (showSkel) {
      addMesh(elbowPivot, new THREE.SphereGeometry(spec.armRadius * 0.85, 10, 10), darkJointMat);
    }

    // Forearm (with brachioradialis bulge higher near elbow!)
    const foreLen = spec.armLen * 0.92;
    const foreGeo = makeTaperedLimb(spec.armRadius * 0.88, spec.armRadius * 1.12, spec.armRadius * 0.58, foreLen);
    addMesh(elbowPivot, foreGeo, showVol ? volMat : skelMat, showVol);

    // Wrist pivot + Stylized hand mitt
    const handPivot = new THREE.Group();
    handPivot.position.set(0, -foreLen, 0);
    elbowPivot.add(handPivot);

    const hand = addMesh(
      handPivot,
      new THREE.BoxGeometry(spec.armRadius * 1.15, 0.13, spec.armRadius * 0.65),
      showVol ? volMat : skelMat,
      showVol,
    );
    hand.position.set(0, -0.06, 0.005);

    return { claviclePivot, shoulderPivot, elbowPivot, handPivot };
  };

  const leftArm = buildArm(1);
  const rightArm = buildArm(-1);

  // ---------------- HIPS + LEGS (With L-shaped Femur & Greater Trochanter!) ----------------
  interface LegRig {
    hipPivot: THREE.Group;
    kneePivot: THREE.Group;
    anklePivot: THREE.Group;
    heelSole: THREE.Object3D;
    toeSole: THREE.Object3D;
  }

  const buildLeg = (side: -1 | 1): LegRig => {
    const hipPivot = new THREE.Group();
    // Lateral hip socket inside pelvis!
    hipPivot.position.set(side * spec.pelvisWidth * 0.78, -0.025, 0.0);
    pelvisPivot.add(hipPivot);

    const trochanterOffset = spec.pelvisWidth * 0.25;

    if (showSkel) {
      // L-shaped femoral neck going laterally out to Greater Trochanter!
      const neckRod = addMesh(
        hipPivot,
        new THREE.CylinderGeometry(0.014, 0.015, trochanterOffset, 8),
        skelMat,
      );
      neckRod.rotation.z = -side * THREE.MathUtils.degToRad(66);
      neckRod.position.set(side * (trochanterOffset * 0.48), 0.01, 0);

      // Greater trochanter landmark dot
      const troDot = addMesh(hipPivot, new THREE.SphereGeometry(0.018, 10, 10), landmarkEmeraldMat);
      troDot.position.set(side * trochanterOffset, -0.005, 0);

      // Femur shaft angled slightly inward to knee
      const femur = addMesh(
        hipPivot,
        makeTaperedLimb(0.022, 0.018, 0.026, spec.thighLen),
        skelMat,
      );
      femur.position.set(side * trochanterOffset, -0.005, 0);
      femur.rotation.z = -side * THREE.MathUtils.degToRad(4.5);
    }

    if (showVol) {
      const thighGeo = makeTaperedLimb(
        spec.thighRadius * 1.08,
        spec.thighRadius * 1.04,
        spec.thighRadius * 0.68,
        spec.thighLen,
      );
      const thighMesh = addMesh(hipPivot, thighGeo, volMat, true);
      // Slight lateral start at trochanter, tapering smoothly to knee
      thighMesh.position.set(side * trochanterOffset * 0.45, 0.02, 0.01);
      thighMesh.rotation.z = -side * THREE.MathUtils.degToRad(2.5);
    }

    const kneePivot = new THREE.Group();
    kneePivot.position.set(side * trochanterOffset * 0.35, -spec.thighLen, 0);
    hipPivot.add(kneePivot);

    if (showSkel) {
      const patella = addMesh(kneePivot, new THREE.BoxGeometry(0.042, 0.045, 0.032), landmarkCyanMat);
      patella.position.set(0, 0.005, spec.thighRadius * 0.55);
    }

    // Shin / Calf (outer high, inner lower asymmetric taper)
    const shinGeo = makeTaperedLimb(
      spec.calfRadius * 0.94,
      spec.calfRadius * 1.15,
      spec.calfRadius * 0.55,
      spec.shinLen,
    );
    const shinMesh = addMesh(kneePivot, shinGeo, showVol ? volMat : skelMat, showVol);
    shinMesh.position.set(0, 0, -0.008);

    const anklePivot = new THREE.Group();
    anklePivot.position.set(0, -spec.shinLen, 0);
    kneePivot.add(anklePivot);

    // Wedge foot
    const foot = addMesh(
      anklePivot,
      new THREE.BoxGeometry(0.078, 0.055, 0.19),
      showVol ? volMat : skelMat,
      showVol,
    );
    foot.position.set(0, -0.03, 0.055);

    const heelSole = new THREE.Object3D();
    heelSole.position.set(0, -0.0575, -0.03);
    anklePivot.add(heelSole);

    const toeSole = new THREE.Object3D();
    toeSole.position.set(0, -0.0575, 0.14);
    anklePivot.add(toeSole);

    return { hipPivot, kneePivot, anklePivot, heelSole, toeSole };
  };

  const leftLeg = buildLeg(1);
  const rightLeg = buildLeg(-1);

  // ---------------- STEP 0 HELPERS: PLUMB LINE & HEAD RULER ----------------
  let plumbLine: THREE.Line | null = null;
  let plumbRing: THREE.Mesh | null = null;
  if (options.showPlumbLine) {
    const lineGeo = trackGeo(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.5, 0)]),
    );
    const lineMat = trackMat(new THREE.LineBasicMaterial({ color: 0xf43f5e }));
    plumbLine = new THREE.Line(lineGeo, lineMat);
    root.add(plumbLine);

    plumbRing = addMesh(
      root,
      new THREE.RingGeometry(0.045, 0.075, 24),
      trackMat(new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide })),
    );
    plumbRing.rotation.x = -Math.PI / 2;
    plumbRing.position.y = 0.004;
  }

  if (options.showHeadRuler) {
    const totalH = legHeight + spec.torsoLen + neckLen + 0.23 * spec.headScale;
    const headUnit = totalH / spec.heads;
    const rulerX = -spec.shoulderHalf - 0.28;
    const rulerMat = trackMat(new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.7 }));

    const spinePts = [new THREE.Vector3(rulerX, 0, 0), new THREE.Vector3(rulerX, totalH, 0)];
    root.add(new THREE.Line(trackGeo(new THREE.BufferGeometry().setFromPoints(spinePts)), rulerMat));

    const maxTicks = Math.ceil(spec.heads);
    for (let i = 0; i <= maxTicks; i++) {
      const y = Math.min(totalH, i * headUnit);
      const tickPts = [new THREE.Vector3(rulerX - 0.05, y, 0), new THREE.Vector3(rulerX + 0.08, y, 0)];
      root.add(new THREE.Line(trackGeo(new THREE.BufferGeometry().setFromPoints(tickPts)), rulerMat));
    }
  }

  const deg = THREE.MathUtils.degToRad;
  const worldPos = new THREE.Vector3();

  const jointObjects: Partial<Record<EditableJointId, THREE.Object3D>> = {
    hips: pelvisPivot,
    spine: spinePivot,
    chest: thoraxPivot,
    neck: neckPivot,
    head: headPivot,
    leftShoulder: leftArm.claviclePivot,
    leftUpperArm: leftArm.shoulderPivot,
    leftLowerArm: leftArm.elbowPivot,
    leftHand: leftArm.handPivot,
    rightShoulder: rightArm.claviclePivot,
    rightUpperArm: rightArm.shoulderPivot,
    rightLowerArm: rightArm.elbowPivot,
    rightHand: rightArm.handPivot,
    leftUpperLeg: leftLeg.hipPivot,
    leftLowerLeg: leftLeg.kneePivot,
    leftFoot: leftLeg.anklePivot,
    rightUpperLeg: rightLeg.hipPivot,
    rightLowerLeg: rightLeg.kneePivot,
    rightFoot: rightLeg.anklePivot,
  };

  const soleMarkers = [leftLeg.heelSole, leftLeg.toeSole, rightLeg.heelSole, rightLeg.toeSole];

  const updateGuides = () => {
    if (plumbLine && plumbRing) {
      root.updateMatrixWorld(true);
      notchMarker.getWorldPosition(worldPos);
      const posAttr = plumbLine.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, worldPos.x, 0.005, worldPos.z);
      posAttr.setXYZ(1, worldPos.x, worldPos.y, worldPos.z);
      posAttr.needsUpdate = true;
      plumbRing.position.set(worldPos.x, 0.005, worldPos.z);
    }
  };

  const groundToFloor = () => {
    root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const marker of soleMarkers) {
      marker.getWorldPosition(worldPos);
      if (worldPos.y < minY) minY = worldPos.y;
    }
    if (Number.isFinite(minY)) {
      pelvisPivot.position.y -= minY;
    }
    updateGuides();
  };

  const applyPoseRaw = (pose: PoseState, autoClavicle: boolean) => {
    pelvisPivot.position.set(0, pelvisCenterY + pose.pelvisY, 0);
    pelvisPivot.rotation.set(deg(pose.pelvisPitch), deg(pose.pelvisYaw), deg(pose.pelvisRoll), 'YXZ');

    spinePivot.rotation.set(deg(pose.spinePitch * 0.45), deg(pose.spineYaw * 0.45), deg(pose.spineRoll * 0.45), 'YXZ');
    thoraxPivot.rotation.set(deg(pose.spinePitch * 0.55), deg(pose.spineYaw * 0.55), deg(pose.spineRoll * 0.55), 'YXZ');

    neckPivot.rotation.set(deg(pose.headPitch * 0.35), deg(pose.headYaw * 0.35), deg(pose.headRoll * 0.35), 'YXZ');
    headPivot.rotation.set(deg(pose.headPitch * 0.65), deg(pose.headYaw * 0.65), deg(pose.headRoll * 0.65), 'YXZ');

    // Left Arm + automatic clavicle coupling
    const lRaise = Math.max(0, pose.lShoulderRoll - 35, -pose.lShoulderPitch - 40);
    leftArm.claviclePivot.rotation.set(0, 0, autoClavicle ? deg(Math.min(24, lRaise * 0.25)) : 0);
    leftArm.shoulderPivot.rotation.set(deg(pose.lShoulderPitch), deg(pose.lShoulderYaw), deg(pose.lShoulderRoll), 'YXZ');
    leftArm.elbowPivot.rotation.set(-deg(pose.lElbow), 0, 0);
    leftArm.handPivot.rotation.set(0, 0, 0);

    // Right Arm + automatic clavicle coupling
    const rRaise = Math.max(0, -pose.rShoulderRoll - 35, -pose.rShoulderPitch - 40);
    rightArm.claviclePivot.rotation.set(0, 0, autoClavicle ? -deg(Math.min(24, rRaise * 0.25)) : 0);
    rightArm.shoulderPivot.rotation.set(deg(pose.rShoulderPitch), deg(pose.rShoulderYaw), deg(pose.rShoulderRoll), 'YXZ');
    rightArm.elbowPivot.rotation.set(-deg(pose.rElbow), 0, 0);
    rightArm.handPivot.rotation.set(0, 0, 0);

    // Legs
    leftLeg.hipPivot.rotation.set(deg(pose.lHipPitch), deg(pose.lHipYaw), deg(pose.lHipRoll), 'YXZ');
    leftLeg.kneePivot.rotation.set(deg(pose.lKnee), 0, 0);
    leftLeg.anklePivot.rotation.set(deg(pose.lAnkle), 0, 0);

    rightLeg.hipPivot.rotation.set(deg(pose.rHipPitch), deg(pose.rHipYaw), deg(pose.rHipRoll), 'YXZ');
    rightLeg.kneePivot.rotation.set(deg(pose.rKnee), 0, 0);
    rightLeg.anklePivot.rotation.set(deg(pose.rAnkle), 0, 0);
  };

  // Capture calm standing quats for per-joint reset
  applyPoseRaw(DEFAULT_POSE, true);
  groundToFloor();
  const standingQuats: Record<string, THREE.Quaternion> = {};
  for (const j of EDITABLE_JOINTS) {
    const obj = jointObjects[j.id];
    if (obj) standingQuats[j.id] = obj.quaternion.clone();
  }

  const applyPose = (pose: PoseState, autoClavicle: boolean, groundMode: 'feet' | 'none' = 'feet') => {
    applyPoseRaw(pose, autoClavicle);
    if (groundMode === 'feet') {
      groundToFloor();
    } else {
      updateGuides();
    }
  };

  const mirrorQuat = (q: THREE.Quaternion) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);

  const PAIRS: Array<[EditableJointId, EditableJointId]> = [
    ['leftShoulder', 'rightShoulder'],
    ['leftUpperArm', 'rightUpperArm'],
    ['leftLowerArm', 'rightLowerArm'],
    ['leftHand', 'rightHand'],
    ['leftUpperLeg', 'rightUpperLeg'],
    ['leftLowerLeg', 'rightLowerLeg'],
    ['leftFoot', 'rightFoot'],
  ];

  const mirrorCurrentPose = () => {
    pelvisPivot.position.x = -pelvisPivot.position.x;
    (['hips', 'spine', 'chest', 'neck', 'head'] as EditableJointId[]).forEach((id) => {
      const obj = jointObjects[id];
      if (obj) obj.quaternion.copy(mirrorQuat(obj.quaternion));
    });
    for (const [lId, rId] of PAIRS) {
      const lObj = jointObjects[lId];
      const rObj = jointObjects[rId];
      if (!lObj || !rObj) continue;
      const lCopy = lObj.quaternion.clone();
      const rCopy = rObj.quaternion.clone();
      lObj.quaternion.copy(mirrorQuat(rCopy));
      rObj.quaternion.copy(mirrorQuat(lCopy));
    }
    updateGuides();
  };

  const mirrorSelectedSide = (id: EditableJointId) => {
    const meta = EDITABLE_JOINTS.find((j) => j.id === id);
    if (!meta?.mirrorPair) return;
    const src = jointObjects[id];
    const dst = jointObjects[meta.mirrorPair];
    if (!src || !dst) return;
    dst.quaternion.copy(mirrorQuat(src.quaternion));
    updateGuides();
  };

  const resetJoint = (id: EditableJointId) => {
    const obj = jointObjects[id];
    if (!obj) return;
    obj.quaternion.copy(standingQuats[id] ?? new THREE.Quaternion());
    if (id === 'hips') {
      pelvisPivot.position.set(0, pelvisCenterY, 0);
      groundToFloor();
    } else {
      updateGuides();
    }
  };

  const captureSnapshot = (): PoseSnapshot => {
    const quats: Record<string, [number, number, number, number]> = {};
    for (const j of EDITABLE_JOINTS) {
      const obj = jointObjects[j.id];
      if (!obj) continue;
      const q = obj.quaternion;
      quats[j.id] = [q.x, q.y, q.z, q.w];
    }
    return {
      hipsPos: [pelvisPivot.position.x, pelvisPivot.position.y, pelvisPivot.position.z],
      quats,
    };
  };

  const restoreSnapshot = (snap: PoseSnapshot) => {
    pelvisPivot.position.set(snap.hipsPos[0], snap.hipsPos[1], snap.hipsPos[2]);
    for (const j of EDITABLE_JOINTS) {
      const obj = jointObjects[j.id];
      const q = snap.quats[j.id];
      if (obj && q) obj.quaternion.set(q[0], q[1], q[2], q[3]);
    }
    updateGuides();
  };

  const solveTwoBoneIK = (limb: IkLimbId, targetWorldPos: THREE.Vector3, poleSwivelDeg = 0) => {
    const isLeg = limb === 'leftFoot' || limb === 'rightFoot';
    const isLeft = limb === 'leftHand' || limb === 'leftFoot';
    const chain =
      limb === 'leftHand'
        ? { upper: leftArm.shoulderPivot, mid: leftArm.elbowPivot, end: leftArm.handPivot, anchorBone: thoraxPivot }
        : limb === 'rightHand'
          ? { upper: rightArm.shoulderPivot, mid: rightArm.elbowPivot, end: rightArm.handPivot, anchorBone: thoraxPivot }
          : limb === 'leftFoot'
            ? { upper: leftLeg.hipPivot, mid: leftLeg.kneePivot, end: leftLeg.anklePivot, anchorBone: pelvisPivot }
            : { upper: rightLeg.hipPivot, mid: rightLeg.kneePivot, end: rightLeg.anklePivot, anchorBone: pelvisPivot };

    solveAnalyticalTwoBoneIK(
      root,
      {
        upper: chain.upper,
        mid: chain.mid,
        end: chain.end,
        isLeg,
        isLeft,
        anchorBone: chain.anchorBone,
        anchorLocalForward: new THREE.Vector3(0, 0, 1),
        anchorLocalLeft: new THREE.Vector3(1, 0, 0),
      },
      targetWorldPos,
      poleSwivelDeg,
    );
    updateGuides();
  };

  return {
    root,
    isHumanoid: true,
    applyPose,
    getJointObject: (id) => jointObjects[id] ?? null,
    getAvailableJoints: () => EDITABLE_JOINTS.map((j) => j.id),
    resetJoint,
    mirrorCurrentPose,
    mirrorSelectedSide,
    groundToFloor,
    solveTwoBoneIK,
    captureSnapshot,
    restoreSnapshot,
    updateGuides,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
