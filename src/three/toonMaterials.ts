import * as THREE from 'three';

export type ShadingMode = 'realistic' | 'cel' | 'gypsum';

export type CameraPresetKey =
  | 'front'
  | 'threeQuarter'
  | 'profile'
  | 'back'
  | 'backThreeQuarter'
  | 'top'
  | 'bottom';

export interface StudioLightConfig {
  azimuthDeg: number;
  elevationDeg: number;
  rimEnabled: boolean;
}

export function createToonGradient(steps: 2 | 3 = 3): THREE.DataTexture {
  const data =
    steps === 2
      ? new Uint8Array([80, 80, 80, 255, 255, 255, 255, 255])
      : new Uint8Array([68, 68, 68, 255, 162, 162, 162, 255, 255, 255, 255, 255]);

  const tex = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function makeShadedMaterial(
  baseHex: string | number,
  mode: ShadingMode,
  gradientTex: THREE.DataTexture,
  options?: {
    roughness?: number;
    transparent?: boolean;
    opacity?: number;
    gypsumHex?: string | number;
    doubleSided?: boolean;
  },
): THREE.Material {
  const side = options?.doubleSided === false ? THREE.FrontSide : THREE.DoubleSide;
  const transparent = options?.transparent ?? false;
  const opacity = options?.opacity ?? 1;
  const depthWrite = !transparent || opacity >= 0.96;

  if (mode === 'cel') {
    const mat = new THREE.MeshToonMaterial({
      color: baseHex,
      gradientMap: gradientTex,
      side,
      transparent,
      opacity,
      depthWrite,
    });
    return mat;
  }

  if (mode === 'gypsum') {
    return new THREE.MeshStandardMaterial({
      color: options?.gypsumHex ?? 0xd7dce5,
      roughness: 0.78,
      metalness: 0.02,
      side,
      transparent,
      opacity,
      depthWrite,
    });
  }

  return new THREE.MeshStandardMaterial({
    color: baseHex,
    roughness: options?.roughness ?? 0.58,
    metalness: 0.04,
    side,
    transparent,
    opacity,
    depthWrite,
  });
}

export function computeKeyLightPosition(
  azimuthDeg: number,
  elevationDeg: number,
  target: THREE.Vector3,
  radius = 8,
): THREE.Vector3 {
  const az = THREE.MathUtils.degToRad(azimuthDeg);
  const el = THREE.MathUtils.degToRad(elevationDeg);
  const cosEl = Math.cos(el);
  const x = target.x + radius * cosEl * Math.sin(az);
  const y = target.y + radius * Math.sin(el);
  const z = target.z + radius * cosEl * Math.cos(az);
  return new THREE.Vector3(x, y, z);
}

export function applyCameraFovWithDistanceCompensation(
  camera: THREE.PerspectiveCamera,
  target: THREE.Vector3,
  newFov: number,
): void {
  const oldFov = camera.fov;
  if (Math.abs(oldFov - newFov) < 0.05) return;

  const oldHalf = THREE.MathUtils.degToRad(oldFov / 2);
  const newHalf = THREE.MathUtils.degToRad(newFov / 2);
  const ratio = Math.tan(oldHalf) / Math.tan(newHalf);

  const offset = camera.position.clone().sub(target).multiplyScalar(ratio);
  camera.position.copy(target).add(offset);
  camera.fov = newFov;
  camera.updateProjectionMatrix();
}

export function setCameraToPreset(
  camera: THREE.PerspectiveCamera,
  target: THREE.Vector3,
  preset: CameraPresetKey,
  distance: number,
): void {
  const dirMap: Record<CameraPresetKey, THREE.Vector3> = {
    front: new THREE.Vector3(0, 0.08, 1),
    threeQuarter: new THREE.Vector3(0.72, 0.18, 0.85),
    profile: new THREE.Vector3(1, 0.06, 0.04),
    back: new THREE.Vector3(0, 0.08, -1),
    backThreeQuarter: new THREE.Vector3(-0.72, 0.18, -0.85),
    top: new THREE.Vector3(0.05, 1.0, 0.35),
    bottom: new THREE.Vector3(0.1, -0.85, 0.72),
  };

  const dir = dirMap[preset].clone().normalize();
  camera.position.copy(target).addScaledVector(dir, distance);
  camera.lookAt(target);
}
