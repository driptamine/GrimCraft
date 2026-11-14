# Into the Breach layout

`layout.json` is extracted from `4p_into_the_breach.sgb` in the same format as
Alvarus. It contains 256 terrain tiles, 4 detail textures,
310 original decal placements of 13 types and 170 entity records.

The game loads the original tile texture assignments and drapes decals over
the terrain using their original positions, sizes and rotations. Coordinates
stay local to the SGB; the map root applies rotation and mirroring once.

`small_round_hole` is temporarily hidden by default on this map. Its original
placement and texture are retained, and the decals panel can show it again.

Rebuild the layout, heightmap and lossless browser PNGs:

```sh
node --import tsx scripts/extract-sgb-layout.mjs maps/4p_into_the_breach/4p_into_the_breach.sgb --assets-dir "maps/4p_into_the_breach/Into The Breach"
```
