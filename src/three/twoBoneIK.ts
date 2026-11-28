import * as THREE from 'three';

export interface TwoBoneChain {
  upper: THREE.Object3D;
  mid: THREE.Object3D;
  end: THREE.Object3D;
  isLeg: boolean;
  isLeft: boolean;
  /** Reference bone defining torso/pelvis orientation for natural anatomical pole direction */
  anchorBone: THREE.Object3D;
  /** Forward direction in anchorBone's local space (e.g. (0,0,-1) for VRM 0.x, (0,0,1) for +Z rigs) */
  anchorLocalForward: THREE.Vector3;
  /** Character's left direction in anchorBone's local space */
  anchorLocalLeft: THREE.Vector3;
}

const _pA = new THREE.Vector3();
const _pB = new THREE.Vector3();
const _pC = new THREE.Vector3();
const _toTarget = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _curDir1 = new THREE.Vector3();
const _curDir2 = new THREE.Vector3();
const _targetDir2 = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _left = new THREE.Vector3();
const _side = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _poleOrtho = new THREE.Vector3();
const _pBTarget = new THREE.Vector3();
const _qAnchor = new THREE.Quaternion();
const _qParent = new THREE.Quaternion();
const _qWorld = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _qSwivel = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);

/**
 * Analytical world-space 2-bone IK solver.
 * Guarantees smooth non-inverting elbow/knee bending toward an anatomical pole vector
 * (knees bend forward, elbows bend backward-outward) plus optional user pole swivel.
 */
export function solveAnalyticalTwoBoneIK(
  root: THREE.Object3D,
  chain: TwoBoneChain,
  targetWorldPos: THREE.Vector3,
  poleSwivelDeg = 0,
): void {
  const { upper, mid, end, isLeg, isLeft, anchorBone, anchorLocalForward, anchorLocalLeft } = chain;
  root.updateMatrixWorld(true);

  upper.getWorldPosition(_pA);
  mid.getWorldPosition(_pB);
  end.getWorldPosition(_pC);

  const l1 = Math.max(0.01, _pA.distanceTo(_pB));
  const l2 = Math.max(0.01, _pB.distanceTo(_pC));

  _toTarget.copy(targetWorldPos).sub(_pA);
  const rawDist = _toTarget.length();
  const minDist = Math.abs(l1 - l2) + 0.015;
  const maxDist = (l1 + l2) * 0.996;
  const d = THREE.MathUtils.clamp(rawDist, minDist, maxDist);

  if (rawDist > 1e-5) {
    _dir.copy(_toTarget).divideScalar(rawDist);
  } else {
    _dir.set(0, -1, 0);
  }

  // Compute anatomical pole vector in world space from character torso/pelvis orientation
  anchorBone.getWorldQuaternion(_qAnchor);
  _fwd.copy(anchorLocalForward).applyQuaternion(_qAnchor).normalize();
  _left.copy(anchorLocalLeft).applyQuaternion(_qAnchor).normalize();
  _side.copy(_left).multiplyScalar(isLeft ? 1 : -1);

  if (isLeg) {
    // Knees bend forward
    _pole.copy(_fwd);
  } else {
    // Elbows bend backward & slightly outward
    _pole.copy(_fwd).multiplyScalar(-0.88).addScaledVector(_side, 0.45).normalize();
  }

  if (Math.abs(poleSwivelDeg) > 0.01) {
    _qSwivel.setFromAxisAngle(_dir, THREE.MathUtils.degToRad(poleSwivelDeg));
    _pole.applyQuaternion(_qSwivel);
  }

  // Orthogonalize pole against limb chord _dir
  _poleOrtho.copy(_pole).addScaledVector(_dir, -_pole.dot(_dir));
  if (_poleOrtho.lengthSq() < 1e-5) {
    _poleOrtho.copy(_side).addScaledVector(_dir, -_side.dot(_dir));
  }
  if (_poleOrtho.lengthSq() < 1e-5) {
    _poleOrtho.copy(_up).addScaledVector(_dir, -_up.dot(_dir));
  }
  _poleOrtho.normalize();

  // Law of cosines for upper-bone flexion angle
  const cosAlpha = THREE.MathUtils.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));
  _pBTarget.copy(_pA).addScaledVector(_dir, l1 * cosAlpha).addScaledVector(_poleOrtho, l1 * sinAlpha);

  // Rotate upper bone so current pA->pB aligns with pA->pBTarget
  _curDir1.copy(_pB).sub(_pA).normalize();
  const desiredDir1 = _pBTarget.sub(_pA).normalize();
  _qDelta.setFromUnitVectors(_curDir1, desiredDir1);

  if (upper.parent) {
    upper.parent.getWorldQuaternion(_qParent);
    upper.getWorldQuaternion(_qWorld);
    upper.quaternion.copy(_qParent.invert()).multiply(_qDelta).multiply(_qWorld);
  } else {
    upper.quaternion.premultiply(_qDelta);
  }
  upper.updateMatrixWorld(true);

  // Rotate mid bone (elbow / knee) so current pB->pC aligns with pB->targetWorldPos
  mid.getWorldPosition(_pB);
  end.getWorldPosition(_pC);
  _curDir2.copy(_pC).sub(_pB);
  _targetDir2.copy(targetWorldPos).sub(_pB);
  if (_curDir2.lengthSq() > 1e-6 && _targetDir2.lengthSq() > 1e-6) {
    _curDir2.normalize();
    _targetDir2.normalize();
    _qDelta.setFromUnitVectors(_curDir2, _targetDir2);
    if (mid.parent) {
      mid.parent.getWorldQuaternion(_qParent);
      mid.getWorldQuaternion(_qWorld);
      mid.quaternion.copy(_qParent.invert()).multiply(_qDelta).multiply(_qWorld);
    } else {
      mid.quaternion.premultiply(_qDelta);
    }
    mid.updateMatrixWorld(true);
  }
}
