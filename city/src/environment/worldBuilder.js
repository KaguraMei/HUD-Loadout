import * as THREE from 'three';

const up = new THREE.Vector3(0, 1, 0);

export function createWorldBuilder() {
  const group = new THREE.Group();
  group.name = 'Snowbound street';
  const geometries = {
    box: new THREE.BoxGeometry(),
    cylinder: new THREE.CylinderGeometry(.5, .5, 1, 9),
    drift: new THREE.IcosahedronGeometry(.5, 1),
  };
  const sets = new Map();
  const transform = new THREE.Object3D();

  function add(shape, material, pos, size, rotation, shadow = false) {
    const key = `${shape}:${material.uuid}:${shadow}`;
    if (!sets.has(key)) sets.set(key, {geometry: geometries[shape], material, shadow, matrices: []});
    transform.position.set(...pos);
    transform.scale.set(...size);
    if (rotation?.isQuaternion) transform.quaternion.copy(rotation);
    else transform.rotation.set(...(rotation ?? [0, 0, 0]));
    transform.updateMatrix();
    sets.get(key).matrices.push(transform.matrix.clone());
  }

  function pole(start, end, radius, material, tapered = 1) {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const direction = b.clone().sub(a);
    const rotation = new THREE.Quaternion().setFromUnitVectors(up, direction.clone().normalize());
    add('cylinder', material, a.lerp(b, .5).toArray(), [radius * 2, direction.length(), radius * 2 * tapered], rotation);
  }

  function mesh(geometry, material, position, rotation = null) {
    const item = new THREE.Mesh(geometry, material);
    item.position.set(...position);
    if (rotation) item.rotation.set(...rotation);
    group.add(item);
    return item;
  }

  function finish() {
    for (const {geometry, material, shadow, matrices} of sets.values()) {
      const batch = new THREE.InstancedMesh(geometry, material, matrices.length);
      batch.receiveShadow = shadow;
      for (const [index, matrix] of matrices.entries()) batch.setMatrixAt(index, matrix);
      batch.instanceMatrix.needsUpdate = true;
      batch.computeBoundingSphere();
      group.add(batch);
    }
    return group;
  }

  return {
    group,
    box: (m, p, s, r, shadow) => add('box', m, p, s, r, shadow),
    cylinder: (m, p, s, r) => add('cylinder', m, p, s, r),
    drift: (m, p, s, r) => add('drift', m, p, s, r, true),
    pole,
    mesh,
    finish,
  };
}

export function disposeWorld(world) {
  const geometry = new Set();
  const materials = new Set();
  const textures = new Set();
  world.traverse(object => {
    if (object.geometry) geometry.add(object.geometry);
    if (object.material) materials.add(object.material);
  });
  for (const item of geometry) item.dispose();
  for (const material of materials) {
    for (const item of Object.values(material)) if (item?.isTexture) textures.add(item);
    material.dispose();
  }
  for (const item of textures) item.dispose();
}
