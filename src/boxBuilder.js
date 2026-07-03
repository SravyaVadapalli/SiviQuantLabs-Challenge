import * as THREE from 'three';
import { scene } from './scene.js';
import { BOX, COLORS } from './parser.js';
import { PANEL_MODEL } from './panelModel.js';
import { uploadedTexture } from './upload.js';

const CALIBRATED_FACE_CROPS = {
  front:  { x: 1087 / 4029, y: 1440 / 4079, width: 930 / 4029, height: 930 / 4079 },
  left:   { x: 155 / 4029, y: 1440 / 4079, width: 930 / 4029, height: 930 / 4079 },
  right:  { x: 2015 / 4029, y: 1440 / 4079, width: 930 / 4029, height: 930 / 4079 },
  back:   { x: 2943 / 4029, y: 1440 / 4079, width: 930 / 4029, height: 930 / 4079 },
  top:    { x: 1087 / 4029, y: 80 / 4079, width: 930 / 4029, height: 930 / 4079 },
  bottom: { x: 1087 / 4029, y: 2820 / 4079, width: 930 / 4029, height: 930 / 4079 }
};

export const boxGroup = new THREE.Group();
export const pivots = {};

function getPanelDimensions(panelDef) {
  return {
    width: Number(panelDef.width) || BOX.width,
    height: Number(panelDef.height) || BOX.height
  };
}

function computePanelCenters() {
  const centers = {};
  const panels = Object.values(PANEL_MODEL);
  const rootPanel = panels.find((panel) => panel.parent === null || panel.parent === undefined);

  if (!rootPanel) {
    throw new Error('PANEL_MODEL must define a root panel with parent=null');
  }

  centers[rootPanel.name] = new THREE.Vector3(0, 0, 0);
  const pending = panels.filter((panel) => panel.name !== rootPanel.name);
  let safe = 0;

  while (pending.length > 0 && safe < 100) {
    safe += 1;
    for (let i = pending.length - 1; i >= 0; i -= 1) {
      const panel = pending[i];
      const parentCenter = centers[panel.parent];
      if (!parentCenter) continue;

      const offset = panel.offset || { x: 0, y: 0, z: 0 };
      centers[panel.name] = parentCenter.clone().add(new THREE.Vector3(offset.x || 0, offset.y || 0, offset.z || 0));
      pending.splice(i, 1);
    }
  }

  return centers;
}

function computeHingeWorldPosition(parentCenter, parentDims, childCenter, hinge) {
  const pos = parentCenter.clone();
  const hingeSide = (hinge || '').toLowerCase();

  if (hingeSide === 'left') {
    pos.x = parentCenter.x - parentDims.width / 2;
    pos.z = childCenter.z;
  } else if (hingeSide === 'right') {
    pos.x = parentCenter.x + parentDims.width / 2;
    pos.z = childCenter.z;
  } else if (hingeSide === 'top') {
    pos.z = parentCenter.z - parentDims.height / 2;
    pos.x = childCenter.x;
  } else if (hingeSide === 'bottom') {
    pos.z = parentCenter.z + parentDims.height / 2;
    pos.x = childCenter.x;
  }

  return pos;
}

function getMeshOffset(panelDef, dims) {
  const hingeSide = (panelDef.hinge || '').toLowerCase();
  const offset = new THREE.Vector3(0, 0, 0);

  if (hingeSide === 'left') {
    offset.x = -dims.width / 2;
  } else if (hingeSide === 'right') {
    offset.x = dims.width / 2;
  } else if (hingeSide === 'top') {
    offset.z = -dims.height / 2;
  } else if (hingeSide === 'bottom') {
    offset.z = dims.height / 2;
  }

  return offset;
}

function getBoundingBox(centers) {
  const entries = Object.values(PANEL_MODEL);
  const xs = [];
  const zs = [];

  entries.forEach((panel) => {
    const center = centers[panel.name];
    const dims = getPanelDimensions(panel);
    xs.push(center.x - dims.width / 2, center.x + dims.width / 2);
    zs.push(center.z - dims.height / 2, center.z + dims.height / 2);
  });

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minZ = Math.min(...zs);
  const maxZ = Math.max(...zs);

  return {
    minX,
    maxX,
    minZ,
    maxZ,
    width: maxX - minX,
    height: maxZ - minZ
  };
}

function getPanelTextureRect(panel, dims, bounds) {
  const center = bounds.centers[panel.name];
  const minX = center.x - dims.width / 2;
  const minZ = center.z - dims.height / 2;

  if (bounds.width === 0 || bounds.height === 0) {
    return { u: 0, v: 0, uw: 1, vh: 1 };
  }

  const u = (minX - bounds.minX) / bounds.width;
  const v = (minZ - bounds.minZ) / bounds.height;
  const uw = dims.width / bounds.width;
  const vh = dims.height / bounds.height;

  return { u, v, uw, vh };
}


function createPanelMaterial(panelDef, dims, bounds) {
  if (uploadedTexture && uploadedTexture.image && bounds) {
    const faceCrop = CALIBRATED_FACE_CROPS[panelDef.name];
    const texture = uploadedTexture.clone();
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.flipY = false;
    const img = uploadedTexture.image;
    const iw = img.width || img.naturalWidth || 0;
    const ih = img.height || img.naturalHeight || 0;

    const u = faceCrop.x;
    const v = faceCrop.y;
    const uw = faceCrop.width;
    const vh = faceCrop.height;

    texture.repeat.set(uw, vh);
    texture.offset.set(u, 1 - v - vh);

    // Log selected calibrated crop and final pixel rectangle for verification
    const px = Math.round(u * iw);
    const py = Math.round(v * ih);
    const pw = Math.round(uw * iw);
    const ph = Math.round(vh * ih);
    // eslint-disable-next-line no-console
    console.log(panelDef.name.toUpperCase(), { calibrated: faceCrop, pixelCrop: { x: px, y: py, width: pw, height: ph } });
    texture.mapping = THREE.UVMapping;
    texture.needsUpdate = true;
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    return new THREE.MeshStandardMaterial({ map: texture, side: THREE.DoubleSide });
  }

  return new THREE.MeshStandardMaterial({ color: COLORS[panelDef.name], side: THREE.DoubleSide });
}

function createPanelMesh(width, height, material) {
  const geometry = new THREE.PlaneGeometry(width, height);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createFlatBox() {
  if (boxGroup.parent) {
    boxGroup.parent.remove(boxGroup);
  }

  boxGroup.clear();
  Object.keys(pivots).forEach((key) => delete pivots[key]);

  const centers = computePanelCenters();
  const bounds = getBoundingBox(centers);
  bounds.centers = centers;

  // If a texture is uploaded, compute and log the exact pixel rectangles
  // for each main panel so we can verify the UV crop regions.
  if (uploadedTexture && uploadedTexture.image) {
    const img = uploadedTexture.image;
    const iw = img.width || img.naturalWidth || 0;
    const ih = img.height || img.naturalHeight || 0;
    const rects = {};
    Object.values(PANEL_MODEL).forEach((panel) => {
      const dims = getPanelDimensions(panel);
      const { u, v, uw, vh } = getPanelTextureRect(panel, dims, bounds);
      const px = Math.round(u * iw);
      const py = Math.round((1 - v - vh) * ih); // top-left y in image coords
      const pw = Math.round(uw * iw);
      const ph = Math.round(vh * ih);
      rects[panel.name.toUpperCase()] = { x: px, y: py, width: pw, height: ph };
    });
    // Log image size and per-face pixel rects for debugging/verification.
    // This is read-only instrumentation and does not modify textures.
    // eslint-disable-next-line no-console
    console.log('Uploaded texture size:', { width: iw, height: ih });
    // eslint-disable-next-line no-console
    console.table(rects);
  }

  const rootPanel = Object.values(PANEL_MODEL).find((panel) => panel.parent === null || panel.parent === undefined);
  const rootDims = getPanelDimensions(rootPanel);

  const rootPivot = new THREE.Group();
  rootPivot.name = rootPanel.name.toUpperCase();
  rootPivot.position.copy(centers[rootPanel.name]);

  const rootMaterial = createPanelMaterial(rootPanel, rootDims, bounds);
  const rootMesh = createPanelMesh(rootDims.width, rootDims.height, rootMaterial);
  rootMesh.position.set(0, 0, 0);
  rootPivot.add(rootMesh);

  pivots[rootPanel.name.toUpperCase()] = rootPivot;
  boxGroup.add(rootPivot);

  Object.values(PANEL_MODEL)
    .filter((panel) => panel.name !== rootPanel.name)
    .forEach((panel) => {
      const parentPivot = pivots[panel.parent.toUpperCase()];
      if (!parentPivot) return;

      const parentDims = getPanelDimensions(PANEL_MODEL[panel.parent]);
      const childDims = getPanelDimensions(panel);
      const parentCenter = centers[panel.parent];
      const childCenter = centers[panel.name];
      const hingeWorld = computeHingeWorldPosition(parentCenter, parentDims, childCenter, panel.hinge);

      const pivot = new THREE.Group();
      pivot.name = panel.name.toUpperCase();

      const parentWorld = new THREE.Vector3();
      parentPivot.getWorldPosition(parentWorld);
      pivot.position.copy(hingeWorld.clone().sub(parentWorld));

      const material = createPanelMaterial(panel, childDims, bounds);
      const mesh = createPanelMesh(childDims.width, childDims.height, material);
      mesh.position.copy(getMeshOffset(panel, childDims));

      parentPivot.add(pivot);
      pivot.add(mesh);

      pivots[panel.name.toUpperCase()] = pivot;
    });

  scene.add(boxGroup);
}

export function resetBox() {
  Object.values(pivots).forEach((pivot) => {
    pivot.rotation.set(0, 0, 0);
  });
}
