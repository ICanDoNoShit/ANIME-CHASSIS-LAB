import * as THREE from 'three';

export type MeshSide = 'left' | 'right' | 'center';

export const MUSCLES_SCENE_SCALE = 0.625;
export const MUSCLES_SCENE_OFFSET = new THREE.Vector3(0.0000275, -0.0003807, -0.0318383);

/**
 * Fixes per-triangle index winding against vertex normals across every triangle,
 * preventing backface/lighting inversion on mirrored BodyParts3D geometry.
 */
export function fixTriangleWinding(geometry: THREE.BufferGeometry): void {
  const indexAttr = geometry.getIndex();
  const posAttr = geometry.getAttribute('position');
  const normAttr = geometry.getAttribute('normal');
  if (!indexAttr || !posAttr || !normAttr) return;

  const arr = indexAttr.array as Uint16Array | Uint32Array;
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const faceN = new THREE.Vector3();
  const vertN = new THREE.Vector3();

  let changed = false;
  for (let i = 0; i + 2 < indexAttr.count; i += 3) {
    const a = arr[i];
    const b = arr[i + 1];
    const c = arr[i + 2];
    p0.fromBufferAttribute(posAttr, a);
    p1.fromBufferAttribute(posAttr, b);
    p2.fromBufferAttribute(posAttr, c);
    e1.subVectors(p1, p0);
    e2.subVectors(p2, p0);
    faceN.crossVectors(e1, e2);
    vertN
      .fromBufferAttribute(normAttr, a)
      .add(e1.fromBufferAttribute(normAttr, b))
      .add(e2.fromBufferAttribute(normAttr, c));
    if (faceN.dot(vertN) < 0) {
      arr[i + 1] = c;
      arr[i + 2] = b;
      changed = true;
    }
  }
  if (changed) {
    indexAttr.needsUpdate = true;
  }
}

/**
 * Splits bilateral muscle meshes with zero midline-crossing triangles into independent
 * left (x > 0, __L) and right (x < 0, __R) sibling meshes sharing vertex/normal BufferAttributes.
 */
export function splitBilateralMuscleIfClean(
  mesh: THREE.Mesh,
  muscScene: THREE.Object3D,
): { mesh: THREE.Mesh; side: MeshSide }[] {
  const geo = mesh.geometry;
  const indexAttr = geo.getIndex();
  const posAttr = geo.getAttribute('position');
  if (!indexAttr || !posAttr) {
    return [{ mesh, side: 'center' }];
  }

  mesh.updateWorldMatrix(true, false);
  const rootInv = new THREE.Matrix4().copy(muscScene.matrixWorld).invert();
  const toMuscSpace = new THREE.Matrix4().multiplyMatrices(rootInv, mesh.matrixWorld);

  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const leftTris: number[] = [];
  const rightTris: number[] = [];
  let crossing = 0;

  const arr = indexAttr.array;
  for (let i = 0; i + 2 < indexAttr.count; i += 3) {
    const a = arr[i];
    const b = arr[i + 1];
    const c = arr[i + 2];
    p0.fromBufferAttribute(posAttr, a).applyMatrix4(toMuscSpace);
    p1.fromBufferAttribute(posAttr, b).applyMatrix4(toMuscSpace);
    p2.fromBufferAttribute(posAttr, c).applyMatrix4(toMuscSpace);

    const minX = Math.min(p0.x, p1.x, p2.x);
    const maxX = Math.max(p0.x, p1.x, p2.x);
    if (minX < -0.003 && maxX > 0.003) {
      crossing++;
      break;
    }

    const avgX = (p0.x + p1.x + p2.x) / 3;
    if (avgX >= 0) {
      leftTris.push(a, b, c);
    } else {
      rightTris.push(a, b, c);
    }
  }

  if (crossing > 0 || leftTris.length === 0 || rightTris.length === 0) {
    return [{ mesh, side: 'center' }];
  }

  const makeHalfGeo = (indices: number[]) => {
    const halfGeo = new THREE.BufferGeometry();
    for (const key of Object.keys(geo.attributes)) {
      halfGeo.setAttribute(key, geo.attributes[key]);
    }
    const useUint32 = posAttr.count > 65535;
    const typed = useUint32 ? new Uint32Array(indices) : new Uint16Array(indices);
    halfGeo.setIndex(new THREE.BufferAttribute(typed, 1));

    const bb = new THREE.Box3();
    const v = new THREE.Vector3();
    for (let i = 0; i < indices.length; i++) {
      v.fromBufferAttribute(posAttr, indices[i]);
      bb.expandByPoint(v);
    }
    halfGeo.boundingBox = bb;
    halfGeo.boundingSphere = bb.getBoundingSphere(new THREE.Sphere());
    return halfGeo;
  };

  const parent = mesh.parent;
  const createHalfMesh = (indices: number[], suffix: string) => {
    const halfMesh = new THREE.Mesh(makeHalfGeo(indices), mesh.material);
    halfMesh.name = `${mesh.name}${suffix}`;
    halfMesh.position.copy(mesh.position);
    halfMesh.quaternion.copy(mesh.quaternion);
    halfMesh.scale.copy(mesh.scale);
    return halfMesh;
  };

  const leftMesh = createHalfMesh(leftTris, '__L');
  const rightMesh = createHalfMesh(rightTris, '__R');

  if (parent) {
    parent.add(leftMesh, rightMesh);
    parent.remove(mesh);
  }
  geo.dispose();

  return [
    { mesh: leftMesh, side: 'left' },
    { mesh: rightMesh, side: 'right' },
  ];
}

/**
 * Expands a world-space Box3 using ONLY indexed vertices referenced by the mesh,
 * preventing split bilateral meshes that share a raw vertex buffer from pulling
 * the bounding box toward the opposite half of the body.
 */
export function expandWorldBoxByMesh(box: THREE.Box3, mesh: THREE.Mesh): void {
  mesh.updateWorldMatrix(true, false);
  const geo = mesh.geometry;
  const posAttr = geo.getAttribute('position');
  if (!posAttr) {
    box.expandByObject(mesh);
    return;
  }
  const indexAttr = geo.getIndex();
  const v = new THREE.Vector3();
  if (indexAttr) {
    const arr = indexAttr.array;
    const stride = arr.length > 6000 ? 3 : 1;
    for (let i = 0; i < arr.length; i += stride) {
      v.fromBufferAttribute(posAttr, arr[i]).applyMatrix4(mesh.matrixWorld);
      box.expandByPoint(v);
    }
  } else {
    for (let i = 0; i < posAttr.count; i++) {
      v.fromBufferAttribute(posAttr, i).applyMatrix4(mesh.matrixWorld);
      box.expandByPoint(v);
    }
  }
}
