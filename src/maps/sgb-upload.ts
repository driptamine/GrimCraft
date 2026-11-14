import * as THREE from 'three';
import { attachGroundShadowOverlay } from '../render/ground-shadows.js';

import { scene, camera, addCameraChangeObserver, PLAYER } from '../core/scene.js';
import { disposeObj, childMeshes } from '../render/three-helpers.js';
import { applySgbRootTransform } from './sgb-mirror.js';
import { factionBasePosition } from './map-layout.js';
import type { SgbMapData } from './sgb-parser.js';

declare global {
  interface Window {
    _multiplayerMode?: unknown;
    __grimcraftShowMainMenu?: () => void;
    __sgbPassGrid?: unknown;
    __sgbSampleHeight?: ((x: number, z: number) => number) | null;
    __sgbTerrainRoot?: THREE.Object3D | null;
    __sgbTexData?: {
      mapName: string;
      scenarioName: string;
      detailTextures: { index: number; path: string }[];
      decalLinks: { id: number; path: string }[];
      decals: { decalIdx: number }[];
    } | null;
  }
}

export let _sgbRoot: THREE.Group | null = null;
export let _sgbMapData: SgbMapData | null = null;
export let _sgbNumTilesX = 0;
export let _sgbNumTilesZ = 0;
export let _sgbCellSize = 0;
export let _sgbTileSize = 0;
export let _sgbRotate = 90;
// Mirror the map left<->right on screen (rows stay, each row reverses).
export let _sgbFlipH = true;
let _sgbTexture: THREE.Texture | null = null;
let _sgbYBase = 0;
let _sgbYDelta = 0;
let _passGridToken = 0;

// Passability paint (<map>_path.json, same folder/naming as the .sgb) for
// ground movement: window.__sgbPassGrid or null when the map has none (slope
// avoidance only). The token drops stale resolves on quick map switches.
async function loadPassGridForMap(mapPath: string): Promise<void> {
  const token = ++_passGridToken;
  window.__sgbPassGrid = null;
  const url = String(mapPath || '').replace(/\.sgb$/i, '') + '_path.json';
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return;
    }
    const doc = await res.json();
    if (token !== _passGridToken) {
      return;
    }
    if (!doc || !Array.isArray(doc.rows) || !doc.grid) {
      return;
    }
    // Hand paint lives in the sidecar edits file so path.json keeps
    // matching the SGB bytes exactly; missing file means no overrides.
    try {
      const eres = await fetch(String(mapPath || '').replace(/\.sgb$/i, '') + '_path_edits.json', { cache: 'no-store' });
      if (eres.ok) {
        const edoc = await eres.json();
        const { applyPathEdits } = await import('../../pathfinding/astar-integrated.js');
        applyPathEdits(doc, edoc && edoc.edits);
      }
    } catch (_) {
      // No overrides: SGB-derived paint stands as is.
    }
    if (token === _passGridToken) window.__sgbPassGrid = doc;
  } catch (_) {
    // Maps without path data behave as before.
  }
}

export function updateTerrainMapY(sliderVal: string | number): void {
  _sgbYDelta = parseFloat(String(sliderVal)) || 0;
  const root = _activeRoot();
  if (root) {
    root.position.y = _sgbYBase + _sgbYDelta;
  }
}

function updateOrientStatus(): void {
  const el = document.getElementById('terrain-map-orient');
  if (!el) {
    return;
  }
  const camDeg = Math.round(((camera?.alpha || 0) * 180) / Math.PI) % 360;
  el.textContent = 'CAMERA ' + camDeg + '° · MAP ' + (Math.round(_sgbRotate) % 360) + '°';
}

function _activeRoot(): THREE.Group | null {
  return _sgbRoot || (scene && scene.getObjectByName('SGB_Map')) || null;
}

export function updateTerrainMapRotate(degVal: string | number): void {
  const degrees = parseFloat(String(degVal)) || 0;
  _sgbRotate = degrees;
  const el = document.getElementById('terrain-map-rotate-val');
  if (el) {
    el.textContent = Math.round(degrees) + '°';
  }
  const root = _activeRoot();
  if (root) {
    applySgbRootTransform(root, degrees, _sgbFlipH);
  }
  updateOrientStatus();
}

function setSgbStatus(msg: string, className = ''): void {
  const element = document.getElementById('terrain-mesh-status');
  if (!element) {
    return;
  }
  element.textContent = msg;
  element.className = 'terrain-status' + (className ? ' ' + className : '');
}

export async function loadSgbFile(file: File): Promise<void> {
  if (!file) {
    return;
  }
  if (!/\.sgb$/i.test(file.name)) {
    setSgbStatus('DROP AN .SGB FILE', 'err');
    return;
  }
  const buffer = await file.arrayBuffer();
  await loadSgbBuffer(buffer, file.name, file.name);
}

export async function loadSgbUrl(url: string, label: string, mapPath = ''): Promise<void> {
  setSgbStatus('LOADING ' + (label || url).slice(0, 24) + '…', 'loading');
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('HTTP ' + res.status);
    }
    const buffer = await res.arrayBuffer();
    await loadSgbBuffer(buffer, label || url, mapPath || url);
  } catch (err) {
    console.error(err);
    setSgbStatus('SGB ERROR: ' + (err instanceof Error ? err.message : String(err)).slice(0, 30), 'err');
  }
}

async function loadSgbBuffer(buffer: ArrayBuffer, label = 'map', mapPath = ''): Promise<void> {
  setSgbStatus('LOADING ' + (label || 'map').slice(0, 24) + '…', 'loading');
  try {
    clearSgbMap(true);
    const terrainModule = await import('./terrain-upload.js');
    if (terrainModule._terrainMeshRoot) {
      terrainModule.clearTerrainMesh(true);
    }
    if (!scene) {
      setSgbStatus('START A GAME FIRST (PLAY OFFLINE)', 'err');
      return;
    }
    const { createSgbParser } = await import('./sgb-parser.js');
    const appearance = await import('./sgb-appearance.js');
    const layout = await appearance.loadSgbLayout(mapPath);
    const parser = createSgbParser(null);
    const mapData = parser.parse(buffer);
    const root = parser.createThreeMap(null, layout ? { tileTextureIndices: layout.terrain.texture_indices.rows.flat() } : {});
    if (mapPath) (window as unknown as { _currentMapKey: string })._currentMapKey = mapPath;
    if (layout) await appearance.applySgbDetailTextures(root, layout, mapPath);
    childMeshes(root).forEach((mesh) => {
      mesh.receiveShadow = true;
      if (scene._registerShadows) {
        scene._registerShadows(mesh);
      }
      attachGroundShadowOverlay(mesh);
    });
    _sgbRoot = root;
    _sgbMapData = mapData;
    window.__sgbSampleHeight = (x, z) => parser.sampleHeight(x, z);
    window.__sgbTerrainRoot = root;
    await loadPassGridForMap(mapPath || label);
    terrainModule.linkSgbRoot(root, parser.numTilesX, parser.numTilesZ);
    const decalModule = await import('./sgb-decals.js');
    if (layout) {
      decalModule.buildSgbDecalsFromLayout(root, layout, (x, z) => parser.sampleHeight(x, z));
    } else {
      decalModule.buildSgbDecals(root, mapData, (x, z) => parser.sampleHeight(x, z));
    }
    // Temporary map-specific visibility override; keep the authored decal
    // and its asset so it can be restored from the decals panel.
    if ((mapPath || label).split('/').pop()?.toLowerCase() === '4p_into_the_breach.sgb') {
      decalModule.setDecalGroupVisible('art/decals/z_all/small_round_hole', false);
    }
    _sgbNumTilesX = parser.numTilesX;
    _sgbNumTilesZ = parser.numTilesZ;
    _sgbCellSize = parser.cellSize;
    _sgbTileSize = parser.tileSize;
    let minY = Infinity;
    childMeshes(root).forEach((mesh) => {
      const tileBox = new THREE.Box3().setFromObject(mesh);
      minY = Math.min(minY, tileBox.min.y);
    });
    if (isFinite(minY)) {
      _sgbYBase = -minY - 6;
      root.position.y = _sgbYBase + _sgbYDelta;
    }
    if (scene._ground) {
      scene._ground.visible = false;
    }
    fitCameraToMap(root, mapPath || label);
    applySgbRootTransform(root, _sgbRotate, _sgbFlipH);
    window.__sgbTexData = {
      mapName: mapData.mapName,
      scenarioName: mapData.scenarioName,
      detailTextures: mapData.detailTextures || [],
      decalLinks: mapData.decalLinks || [],
      decals: mapData.decals || [],
    };
    import('./sgb-textures.js').then((module) => module.renderTextureList());
    setSgbStatus(
      '✓ ' + (label || mapData.mapName).slice(0, 24) + '\n' +
      mapData.mapName + ' · ' + mapData.scenarioName + '\n' +
      parser.numTilesX + '×' + parser.numTilesZ + ' tiles · cell ' + parser.cellSize + 'u',
      'ok',
    );
  } catch (err) {
    console.error(err);
    setSgbStatus('SGB ERROR: ' + (err instanceof Error ? err.message : String(err)).slice(0, 30), 'err');
  }
}

// Camera yaw per map: alvarus sits at 315° (tuned view), every other map
// keeps the π yaw.
const CAMERA_ALPHA_ALVARUS = (7 * Math.PI) / 4;
const CAMERA_ALPHA_NEW_MAPS = Math.PI;

// Camera distance per map: alvarus uses the fixed tuned radius, every other
// map keeps the bounding-box fit passed in.
const CAMERA_RADIUS_ALVARUS = 55;

export function cameraAlphaForMap(mapPath: string): number {
  return /alvarus/i.test(String(mapPath || '')) ? CAMERA_ALPHA_ALVARUS : CAMERA_ALPHA_NEW_MAPS;
}

export function cameraRadiusForMap(mapPath: string, fitRadius: number): number {
  return /alvarus/i.test(String(mapPath || '')) ? CAMERA_RADIUS_ALVARUS : fitRadius;
}

// Far plane per map size: big maps sit the camera past the default far plane,
// which would clip the whole map. Never shrinks an already-large far.
export function cameraFarForRadius(currentFar: number, radius: number): number {
  return Math.max(currentFar || 0, radius * 1.2);
}

// Default camera target: the player's IG base when the layout has one,
// else the terrain bbox center. Pure (testable) — fitCameraToMap applies it.
export function cameraTargetForMap(mapId: string, center: THREE.Vector3): { x: number; y: number; z: number } {
  const igBase = factionBasePosition(mapId, PLAYER, 'ig');
  if (igBase) {
    return { x: igBase.x, y: 0, z: igBase.z };
  }
  return { x: center.x, y: center.y, z: center.z };
}

function fitCameraToMap(root: THREE.Group, mapId = ''): void {
  if (!camera) {
    return;
  }
  const meshes = childMeshes(root);
  if (!meshes.length) {
    return;
  }
  const worldMin = new THREE.Vector3(Infinity, Infinity, Infinity);
  const worldMax = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
  for (const mesh of meshes) {
    const meshBox = new THREE.Box3().setFromObject(mesh);
    worldMin.min(meshBox.min);
    worldMax.max(meshBox.max);
  }
  const center = worldMin.add(worldMax).multiplyScalar(0.5);
  const size = worldMax.sub(worldMin);
  const radius = cameraRadiusForMap(mapId, Math.max(size.x, size.z) * 5 + 40);
  if (camera.upperRadiusLimit < radius) {
    camera.upperRadiusLimit = radius;
  }
  const target = cameraTargetForMap(mapId, center);
  camera.target.set(target.x, target.y, target.z);
  camera.alpha = cameraAlphaForMap(mapId);
  camera.radius = radius;
  camera.far = cameraFarForRadius(camera.far, radius);
  camera.updateProjectionMatrix();
  updateOrientStatus();
  if (!camera._orientObs) {
    camera._orientObs = true;
    addCameraChangeObserver(() => updateOrientStatus());
  }
}

export function clearSgbMap(silent: boolean): void {
  const root = _activeRoot();
  if (root) {
    childMeshes(root).forEach((mesh) => disposeObj(mesh));
    disposeObj(root);
  }
  _sgbRoot = null;
  _sgbMapData = null;
  _passGridToken += 1;
  window.__sgbTexData = null;
  window.__sgbSampleHeight = null;
  window.__sgbTerrainRoot = null;
  window.__sgbPassGrid = null;
  import('./terrain-upload.js').then((module) => module.linkSgbRoot(null, 0, 0));
  import('./sgb-textures.js').then((module) => module.clearTextureList());
  import('./sgb-decals.js').then((module) => module.clearSgbDecals());
  if (scene && scene._ground) {
    scene._ground.visible = true;
  }
  if (!silent) {
    setSgbStatus('NO TERRAIN MESH LOADED');
  }
}
