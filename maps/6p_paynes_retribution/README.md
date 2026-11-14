# Payne's Retribution layout

`layout.json` is extracted from `6p_paynes_retribution.sgb` in the same format as
Alvarus. It contains 1024 terrain tiles, 8 detail textures,
557 original decal placements of 19 types and 406 entity records.

The game loads the original tile texture assignments and drapes decals over
the terrain using their original positions, sizes and rotations. Coordinates
stay local to the SGB; the map root applies rotation and mirroring once.

Rebuild the layout, heightmap and lossless browser PNGs:

```sh
node --import tsx scripts/extract-sgb-layout.mjs maps/6p_paynes_retribution/6p_paynes_retribution.sgb --assets-dir "maps/6p_paynes_retribution/Payne"
```

`snowy_dirt_04.png` comes from the identical art reference in the supplied
Into the Breach pack. After extracting both packs, copy it into this map:

```sh
cp maps/4p_into_the_breach/decals/snowy_dirt_04.png maps/6p_paynes_retribution/decals/snowy_dirt_04.png
```

The added `crater_snow_02` source files are stored under `Payne/decals/`.
All 557 original decal placements now have their referenced textures.
