import { EditableJointId, JOINT_META_BY_ID } from './poseEditorTypes';

export interface JointEulerLimits {
  x: [number, number];
  y: [number, number];
  z: [number, number];
}

function signedRange(minPos: number, maxPos: number, sign: number): [number, number] {
  return sign >= 0 ? [minPos, maxPos] : [-maxPos, -minPos];
}

/**
 * Returns Unity Humanoid-based anatomical Euler rotation limits (in degrees, `'YXZ'` order)
 * relative to a VRM bone's rest quaternion, respecting VRM 0.x vs VRM 1.0 local bone axes.
 * Returns `null` for `hips` so global root orientation remains unrestricted.
 */
export function getVrmJointLimits(id: EditableJointId, isVrm0: boolean): JointEulerLimits | null {
  if (id === 'hips') return null;

  const s = isVrm0 ? -1 : 1;
  const meta = JOINT_META_BY_ID[id];

  if (meta?.isFinger && meta.fingerSide) {
    const side = meta.fingerSide;
    const zSign = side === 'left' ? (isVrm0 ? 1 : -1) : isVrm0 ? -1 : 1;
    const ySign = side === 'left' ? (isVrm0 ? -1 : 1) : isVrm0 ? 1 : -1;

    if (id.endsWith('ThumbProximal')) {
      return {
        x: [-35, 35],
        y: signedRange(-45, 70, -ySign),
        z: signedRange(-30, 60, zSign),
      };
    }
    if (id.endsWith('ThumbIntermediate')) {
      return {
        x: [-15, 15],
        y: [-45, 45],
        z: signedRange(-15, 75, zSign),
      };
    }
    if (id.endsWith('ThumbDistal')) {
      return {
        x: [-10, 10],
        y: [-40, 40],
        z: signedRange(-20, 85, zSign),
      };
    }
    if (id.endsWith('Proximal')) {
      return {
        x: [-10, 10],
        y: [-25, 25],
        z: signedRange(-20, 95, zSign),
      };
    }
    if (id.endsWith('Intermediate')) {
      return {
        x: [-5, 5],
        y: [-5, 5],
        z: signedRange(-5, 105, zSign),
      };
    }
    if (id.endsWith('Distal')) {
      return {
        x: [-5, 5],
        y: [-5, 5],
        z: signedRange(-5, 85, zSign),
      };
    }
  }

  switch (id) {
    case 'spine':
    case 'chest':
    case 'neck':
    case 'head':
      return { x: [-40, 40], y: [-40, 40], z: [-40, 40] };

    case 'leftShoulder':
    case 'rightShoulder':
      return { x: [-20, 20], y: [-20, 20], z: [-25, 30] };

    case 'leftUpperArm':
    case 'rightUpperArm':
      return { x: [-135, 135], y: [-95, 95], z: [-135, 135] };

    case 'leftLowerArm':
      return { x: [-90, 90], y: [-150, 5], z: [-10, 10] };

    case 'rightLowerArm':
      return { x: [-90, 90], y: [-5, 150], z: [-10, 10] };

    case 'leftHand':
    case 'rightHand':
      return { x: [-35, 35], y: [-45, 45], z: [-80, 80] };

    case 'leftUpperLeg':
    case 'rightUpperLeg':
      return {
        x: s === 1 ? [-130, 60] : [-60, 130],
        y: [-60, 60],
        z: [-70, 70],
      };

    case 'leftLowerLeg':
    case 'rightLowerLeg':
      return {
        x: s === 1 ? [-5, 150] : [-150, 5],
        y: [-15, 15],
        z: [-5, 5],
      };

    case 'leftFoot':
    case 'rightFoot':
      return { x: [-50, 55], y: [-35, 35], z: [-35, 35] };

    default:
      return null;
  }
}
