// Runtime source for map files: local /maps in dev, the R2 bucket in
// production (see mapUrl in render/assets). Build-time vite globs cannot
// see R2, so every map load goes through here.
import { mapUrl } from '../render/assets.js';

export interface RemoteMapEntry {
  path: string;
  url: string;
  name: string;
  players: number | null;
  previewUrl: string | null;
}

// maps/<dir>/... from a map key, .sgb path or R2 url.
export function mapDirFromKey(mapPath: unknown): string {
  const match = String(mapPath || '').match(/(?:^|\/)maps\/([^/]+)(?:\/|$)/);
  return match ? match[1] : '';
}

export function mapFileUrl(mapDir: string, file: string): string {
  if (!mapDir || !file) return file;
  return mapUrl(`/maps/${mapDir}/${String(file).replace(/^\/+/, '')}`);
}

// Map grid/layout loads must bypass the service worker's stale caches in
// dev (fresh paint while iterating), but stay cacheable in production so
// START BATTLE reuses the prefetched files instead of re-downloading them.
export function mapFetchInit(): RequestInit {
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') return { cache: 'no-store' };
  }
  return {};
}

export function fetchMapFile(url: string): Promise<Response> {
  return fetch(url, mapFetchInit());
}

let _manifest: RemoteMapEntry[] | null | undefined;
let _manifestUrl: string | null = null;

export function mapManifestUrl(): string {
  if (!_manifestUrl) _manifestUrl = mapUrl('/maps/manifest.json');
  return _manifestUrl;
}

export async function listRemoteMaps(fetchImpl: typeof fetch = fetch): Promise<RemoteMapEntry[]> {
  if (_manifest !== null && _manifest !== undefined) return _manifest;
  try {
    const res = await fetchImpl(mapManifestUrl(), mapFetchInit());
    if (!res.ok) throw new Error(`map manifest: HTTP ${res.status}`);
    const doc = await res.json();
    const entries = (Array.isArray(doc) ? doc : doc.maps || []) as Array<{
      path: string; name: string; players: number | null; preview: string | null;
    }>;
    _manifest = entries
      .filter((e) => e && e.path)
      .map((e) => ({
        path: e.path,
        url: mapUrl(e.path),
        name: e.name || e.path,
        players: e.players ?? null,
        previewUrl: e.preview ? mapUrl(e.preview) : null,
      }));
  } catch {
    _manifest = [];
  }
  return _manifest;
}

export function resetMapManifestForTests(): void {
  _manifest = undefined;
  _manifestUrl = null;
}

// All runtime files one battle needs from a map folder: .sgb, layout,
// heightmap-adjacent sidecars, every referenced detail texture + decal, the
// passability grid and the card preview. Used to warm the HTTP cache in the
// background while the player browses the map list.
export function collectMapFileUrls(
  mapDir: string,
  layout: {
    terrain?: { detail_textures?: Array<{ file?: string }> };
    decals?: Array<{ ref?: string }>;
  } | null,
): string[] {
  if (!mapDir) return [];
  const urls: string[] = [];
  const seen = new Set<string>();
  const push = (file: string | undefined | null): void => {
    if (!file) return;
    const url = mapFileUrl(mapDir, file);
    if (!seen.has(url)) { seen.add(url); urls.push(url); }
  };
  push(`${mapDir}.sgb`);
  push('layout.json');
  push(`${mapDir}_path.json`);
  for (const detail of layout?.terrain?.detail_textures || []) push(detail.file);
  const decals = new Set<string>();
  for (const decal of layout?.decals || []) {
    const rel = String(decal.ref || '').replace(/^art\/decals\//, '').replace(/\.(tga|dds|png|jpe?g|webp)$/i, '');
    if (rel) decals.add(`${rel.split('/').pop()}.png`);
  }
  for (const file of decals) push(`decals/${file}`);
  return urls;
}

// Background warm-up: fetch every runtime file of the clicked map through
// the service worker cache while the player browses, so START BATTLE finds
// them locally. Fire-and-forget; failures just mean a regular load later.
export function prefetchMapFiles(card: { path?: string | null } | null | undefined): void {
  const dir = mapDirFromKey(card?.path);
  if (!dir) return;
  void (async () => {
    try {
      const res = await fetchMapFile(mapFileUrl(dir, 'layout.json'));
      const layout = res.ok ? await res.json().catch(() => null) : null;
      const urls = collectMapFileUrls(dir, layout);
      await Promise.allSettled(urls.map(async (url) => {
        try {
          const file = await fetchMapFile(url);
          if (file.ok) await file.arrayBuffer().catch(() => null);
        } catch { /* background only */ }
      }));
    } catch { /* background only */ }
  })();
}

// R2-side twin of the DECAL_GLOB record: same `/maps/<dir>/decals/...` keys
// so resolveDecalUrl works unchanged, values pointing at the bucket.
export function r2DecalAssets(
  mapKey: unknown,
  decals: Array<{ ref?: string }> | null | undefined,
): Record<string, string> {
  const dir = mapDirFromKey(mapKey);
  const assets: Record<string, string> = {};
  if (!dir || !decals) return assets;
  for (const decal of decals) {
    const rel = String(decal?.ref || '').replace(/^art\/decals\//, '').replace(/\.(tga|dds|png|jpe?g|webp)$/i, '');
    if (!rel) continue;
    const filename = rel.split('/').pop()!;
    for (const name of new Set([rel, filename])) {
      assets[`/maps/${dir}/decals/${name}.png`] = mapFileUrl(dir, `decals/${filename}.png`);
    }
  }
  return assets;
}
