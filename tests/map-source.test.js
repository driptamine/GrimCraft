import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mapBase, mapUrl } from '../src/render/assets.js';
import {
  mapDirFromKey,
  mapFileUrl,
  mapFetchInit,
  mapManifestUrl,
  listRemoteMaps,
  resetMapManifestForTests,
  collectMapFileUrls,
  r2DecalAssets,
  prefetchMapFiles,
} from '../src/maps/map-source.js';

describe('map source urls', () => {
  it('keeps local paths unchanged without a map base (dev)', () => {
    assert.equal(mapBase(), '');
    assert.equal(mapUrl('/maps/2p_blood_river/2p_blood_river.sgb'), '/maps/2p_blood_river/2p_blood_river.sgb');
    assert.equal(mapUrl(''), '');
    assert.equal(mapUrl('https://cdn.example.com/maps/a.sgb'), 'https://cdn.example.com/maps/a.sgb');
  });

  it('extracts the map dir from keys, paths and urls', () => {
    assert.equal(mapDirFromKey('maps/2p_blood_river/2p_blood_river.sgb'), '2p_blood_river');
    assert.equal(mapDirFromKey('/maps/2p_blood_river/2p_blood_river.sgb'), '2p_blood_river');
    assert.equal(mapDirFromKey('https://r2.example.com/maps/2p_blood_river/2p_blood_river.sgb'), '2p_blood_river');
    assert.equal(mapDirFromKey('arena'), '');
    assert.equal(mapDirFromKey(null), '');
  });

  it('addresses files inside the map folder', () => {
    assert.equal(mapFileUrl('2p_blood_river', 'layout.json'), '/maps/2p_blood_river/layout.json');
    assert.equal(mapFileUrl('', 'layout.json'), 'layout.json');
  });

  it('uses no-store only on localhost (dev iteration)', () => {
    const keep = globalThis.window;
    try {
      globalThis.window = { location: { hostname: 'localhost' } };
      assert.deepEqual(mapFetchInit(), { cache: 'no-store' });
      globalThis.window = { location: { hostname: 'grimcraft.example.com' } };
      assert.deepEqual(mapFetchInit(), {});
      // @ts-expect-error probe without window
      delete globalThis.window;
      assert.deepEqual(mapFetchInit(), {});
    } finally {
      if (keep === undefined) delete globalThis.window;
      else globalThis.window = keep;
    }
  });
});

describe('remote map manifest', () => {
  it('resolves entries to local files when no base is set', async () => {
    resetMapManifestForTests();
    let fetched = '';
    const stubFetch = (async (url) => {
      fetched = String(url);
      return { ok: true, json: async () => [{ path: '/maps/a/a.sgb', name: 'a', players: 2, preview: '/maps/a/a_icon_custom.png' }] };
    });
    const entries = await listRemoteMaps(stubFetch);
    assert.equal(fetched, '/maps/manifest.json');
    assert.deepEqual(entries, [{
      path: '/maps/a/a.sgb',
      url: '/maps/a/a.sgb',
      name: 'a',
      players: 2,
      previewUrl: '/maps/a/a_icon_custom.png',
    }]);
  });

  it('returns [] when the manifest cannot load', async () => {
    resetMapManifestForTests();
    const failing = async () => ({ ok: false, status: 404 });
    assert.deepEqual(await listRemoteMaps(failing), []);
    const throwing = async () => { throw new Error('offline'); };
    resetMapManifestForTests();
    assert.deepEqual(await listRemoteMaps(throwing), []);
  });
});

describe('map file collection', () => {
  const layout = {
    terrain: { detail_textures: [{ file: 'textures/rocky_ground.png' }] },
    decals: [{ ref: 'art/decals/z_all/crater_02b' }, { ref: 'art/decals/jungle/stone_pile_02' }],
  };

  it('lists sgb, layout, grid and every referenced texture and decal', () => {
    const urls = collectMapFileUrls('2p_blood_river', layout);
    for (const file of [
      '/maps/2p_blood_river/2p_blood_river.sgb',
      '/maps/2p_blood_river/layout.json',
      '/maps/2p_blood_river/2p_blood_river_path.json',
      '/maps/2p_blood_river/textures/rocky_ground.png',
      '/maps/2p_blood_river/decals/crater_02b.png',
      '/maps/2p_blood_river/decals/stone_pile_02.png',
    ]) {
      assert.ok(urls.includes(file), file);
    }
    assert.deepEqual([...new Set(urls)], urls, 'no duplicates');
  });

  it('builds R2 decal records keyed like the vite glob', () => {
    const assets = r2DecalAssets('/maps/2p_blood_river/2p_blood_river.sgb', layout.decals);
    assert.equal(assets['/maps/2p_blood_river/decals/z_all/crater_02b.png'], '/maps/2p_blood_river/decals/crater_02b.png');
    assert.equal(assets['/maps/2p_blood_river/decals/crater_02b.png'], '/maps/2p_blood_river/decals/crater_02b.png');
    assert.deepEqual(r2DecalAssets('arena', layout.decals), {});
    assert.deepEqual(r2DecalAssets('/maps/a/a.sgb', null), {});
  });

  it('prefetches the map files in the background and skips arena', async () => {
    const fetched = [];
    const stubFetch = async (url) => {
      fetched.push(String(url));
      if (String(url).endsWith('layout.json')) {
        return { ok: true, json: async () => layout, arrayBuffer: async () => new ArrayBuffer(0) };
      }
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(1) };
    };
    const realFetch = globalThis.fetch;
    globalThis.fetch = stubFetch;
    try {
      prefetchMapFiles({ path: '/maps/2p_blood_river/2p_blood_river.sgb' });
      prefetchMapFiles({ path: null });
      await new Promise((resolve) => setTimeout(resolve, 50));
    } finally {
      globalThis.fetch = realFetch;
    }
    assert.ok(fetched.includes('/maps/2p_blood_river/2p_blood_river.sgb'), `fetched sgb, got ${fetched.length} urls`);
    assert.ok(fetched.includes('/maps/2p_blood_river/decals/crater_02b.png'));
  });
});
