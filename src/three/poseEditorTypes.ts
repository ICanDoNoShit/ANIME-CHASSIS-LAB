import * as THREE from 'three';
import type { Lang } from '../i18n/LanguageContext';

export type FingerNameKey = 'Thumb' | 'Index' | 'Middle' | 'Ring' | 'Little';
export type FingerSegmentKey = 'Proximal' | 'Intermediate' | 'Distal';

export type FingerJointId =
  | `left${FingerNameKey}${FingerSegmentKey}`
  | `right${FingerNameKey}${FingerSegmentKey}`;

export type EditableJointId =
  | 'hips'
  | 'spine'
  | 'chest'
  | 'neck'
  | 'head'
  | 'leftShoulder'
  | 'leftUpperArm'
  | 'leftLowerArm'
  | 'leftHand'
  | 'rightShoulder'
  | 'rightUpperArm'
  | 'rightLowerArm'
  | 'rightHand'
  | 'leftUpperLeg'
  | 'leftLowerLeg'
  | 'leftFoot'
  | 'rightUpperLeg'
  | 'rightLowerLeg'
  | 'rightFoot'
  | FingerJointId;

export type IkLimbId = 'leftHand' | 'rightHand' | 'leftFoot' | 'rightFoot';

export interface JointMeta {
  id: EditableJointId;
  labelRu: string;
  labelEn: string;
  shortRu: string;
  shortEn: string;
  group: 'torso' | 'left' | 'right';
  colorHex: string;
  canTranslate?: boolean;
  ikLimb?: IkLimbId;
  mirrorPair?: EditableJointId;
  isFinger?: boolean;
  fingerSide?: 'left' | 'right';
}

export const EDITABLE_JOINTS: JointMeta[] = [
  { id: 'head', labelRu: 'Голова', labelEn: 'Head', shortRu: 'Голова', shortEn: 'Head', group: 'torso', colorHex: '#38bdf8' },
  { id: 'neck', labelRu: 'Шея', labelEn: 'Neck', shortRu: 'Шея', shortEn: 'Neck', group: 'torso', colorHex: '#60a5fa' },
  { id: 'chest', labelRu: 'Грудная клетка', labelEn: 'Ribcage / Chest', shortRu: 'Грудь', shortEn: 'Chest', group: 'torso', colorHex: '#38bdf8' },
  { id: 'spine', labelRu: 'Поясница (Позвоночник)', labelEn: 'Lower Back (Spine)', shortRu: 'Поясница', shortEn: 'Spine', group: 'torso', colorHex: '#818cf8' },
  { id: 'hips', labelRu: 'Таз (Центр тела)', labelEn: 'Pelvis (Hips)', shortRu: 'Таз', shortEn: 'Hips', group: 'torso', colorHex: '#f59e0b', canTranslate: true },

  { id: 'leftShoulder', labelRu: 'Л. Ключица', labelEn: 'L. Clavicle', shortRu: 'Л.Ключ.', shortEn: 'L.Clav.', group: 'left', colorHex: '#34d399', mirrorPair: 'rightShoulder' },
  { id: 'leftUpperArm', labelRu: 'Л. Плечо', labelEn: 'L. Upper Arm', shortRu: 'Л.Плечо', shortEn: 'L.Arm', group: 'left', colorHex: '#10b981', mirrorPair: 'rightUpperArm' },
  { id: 'leftLowerArm', labelRu: 'Л. Локоть', labelEn: 'L. Elbow', shortRu: 'Л.Локоть', shortEn: 'L.Elbow', group: 'left', colorHex: '#34d399', mirrorPair: 'rightLowerArm' },
  { id: 'leftHand', labelRu: 'Л. Кисть', labelEn: 'L. Hand', shortRu: 'Л.Кисть', shortEn: 'L.Hand', group: 'left', colorHex: '#f43f5e', ikLimb: 'leftHand', mirrorPair: 'rightHand' },

  { id: 'rightShoulder', labelRu: 'П. Ключица', labelEn: 'R. Clavicle', shortRu: 'П.Ключ.', shortEn: 'R.Clav.', group: 'right', colorHex: '#34d399', mirrorPair: 'leftShoulder' },
  { id: 'rightUpperArm', labelRu: 'П. Плечо', labelEn: 'R. Upper Arm', shortRu: 'П.Плечо', shortEn: 'R.Arm', group: 'right', colorHex: '#10b981', mirrorPair: 'leftUpperArm' },
  { id: 'rightLowerArm', labelRu: 'П. Локоть', labelEn: 'R. Elbow', shortRu: 'П.Локоть', shortEn: 'R.Elbow', group: 'right', colorHex: '#34d399', mirrorPair: 'leftLowerArm' },
  { id: 'rightHand', labelRu: 'П. Кисть', labelEn: 'R. Hand', shortRu: 'П.Кисть', shortEn: 'R.Hand', group: 'right', colorHex: '#f43f5e', ikLimb: 'rightHand', mirrorPair: 'leftHand' },

  { id: 'leftUpperLeg', labelRu: 'Л. Бедро', labelEn: 'L. Thigh', shortRu: 'Л.Бедро', shortEn: 'L.Thigh', group: 'left', colorHex: '#fbbf24', mirrorPair: 'rightUpperLeg' },
  { id: 'leftLowerLeg', labelRu: 'Л. Колено', labelEn: 'L. Knee', shortRu: 'Л.Колено', shortEn: 'L.Knee', group: 'left', colorHex: '#f59e0b', mirrorPair: 'rightLowerLeg' },
  { id: 'leftFoot', labelRu: 'Л. Стопа', labelEn: 'L. Foot', shortRu: 'Л.Стопа', shortEn: 'L.Foot', group: 'left', colorHex: '#f43f5e', ikLimb: 'leftFoot', mirrorPair: 'rightFoot' },

  { id: 'rightUpperLeg', labelRu: 'П. Бедро', labelEn: 'R. Thigh', shortRu: 'П.Бедро', shortEn: 'R.Thigh', group: 'right', colorHex: '#fbbf24', mirrorPair: 'leftUpperLeg' },
  { id: 'rightLowerLeg', labelRu: 'П. Колено', labelEn: 'R. Knee', shortRu: 'П.Колено', shortEn: 'R.Knee', group: 'right', colorHex: '#f59e0b', mirrorPair: 'leftLowerLeg' },
  { id: 'rightFoot', labelRu: 'П. Стопа', labelEn: 'R. Foot', shortRu: 'П.Стопа', shortEn: 'R.Foot', group: 'right', colorHex: '#f43f5e', ikLimb: 'rightFoot', mirrorPair: 'leftFoot' },
  ...((): JointMeta[] => {
    const fingers: Array<{
      key: FingerNameKey;
      ru: string;
      en: string;
      shortRu: string;
      shortEn: string;
      color: string;
    }> = [
      { key: 'Thumb', ru: 'Большой', en: 'Thumb', shortRu: 'Бол.', shortEn: 'Thm', color: '#f472b6' },
      { key: 'Index', ru: 'Указат.', en: 'Index', shortRu: 'Ук.', shortEn: 'Idx', color: '#38bdf8' },
      { key: 'Middle', ru: 'Средний', en: 'Middle', shortRu: 'Ср.', shortEn: 'Mid', color: '#34d399' },
      { key: 'Ring', ru: 'Безым.', en: 'Ring', shortRu: 'Без.', shortEn: 'Rng', color: '#fbbf24' },
      { key: 'Little', ru: 'Мизинец', en: 'Pinky', shortRu: 'Миз.', shortEn: 'Pnk', color: '#a78bfa' },
    ];
    const segs: Array<{ key: FingerSegmentKey; idx: number; ru: string; en: string }> = [
      { key: 'Proximal', idx: 1, ru: '1 (осн.)', en: '1 (base)' },
      { key: 'Intermediate', idx: 2, ru: '2 (сред.)', en: '2 (mid)' },
      { key: 'Distal', idx: 3, ru: '3 (конч.)', en: '3 (tip)' },
    ];
    const out: JointMeta[] = [];
    for (const side of ['left', 'right'] as const) {
      const other = side === 'left' ? 'right' : 'left';
      const sRu = side === 'left' ? 'Л.' : 'П.';
      const sEn = side === 'left' ? 'L.' : 'R.';
      for (const f of fingers) {
        for (const seg of segs) {
          const id = `${side}${f.key}${seg.key}` as FingerJointId;
          const mirrorId = `${other}${f.key}${seg.key}` as FingerJointId;
          out.push({
            id,
            labelRu: `${sRu} ${f.ru} ${seg.ru}`,
            labelEn: `${sEn} ${f.en} ${seg.en}`,
            shortRu: `${sRu}${f.shortRu}${seg.idx}`,
            shortEn: `${sEn}${f.shortEn}${seg.idx}`,
            group: side,
            colorHex: f.color,
            mirrorPair: mirrorId,
            isFinger: true,
            fingerSide: side,
          });
        }
      }
    }
    return out;
  })(),
];

export const JOINT_META_BY_ID: Record<EditableJointId, JointMeta> = Object.fromEntries(
  EDITABLE_JOINTS.map((j) => [j.id, j]),
) as Record<EditableJointId, JointMeta>;

export function getJointLabel(meta: JointMeta, lang: Lang): string {
  return lang === 'en' ? meta.labelEn : meta.labelRu;
}

export function getJointShort(meta: JointMeta, lang: Lang): string {
  return lang === 'en' ? meta.shortEn : meta.shortRu;
}

export interface PoseSnapshot {
  hipsPos: [number, number, number];
  quats: Record<string, [number, number, number, number]>;
}

export interface InteractivePoseRig {
  root: THREE.Group;
  isHumanoid: boolean;
  getJointObject: (id: EditableJointId) => THREE.Object3D | null;
  getAvailableJoints: () => EditableJointId[];
  resetJoint: (id: EditableJointId) => void;
  mirrorCurrentPose: () => void;
  mirrorSelectedSide: (id: EditableJointId) => void;
  groundToFloor: () => void;
  solveTwoBoneIK: (limb: IkLimbId, targetWorldPos: THREE.Vector3, poleSwivelDeg?: number) => void;
  captureSnapshot: () => PoseSnapshot;
  restoreSnapshot: (snap: PoseSnapshot) => void;
  clampJointRotation?: (id: EditableJointId) => boolean;
  updateGuides: () => void;
  dispose: () => void;
}
