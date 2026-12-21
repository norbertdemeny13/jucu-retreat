# Jucu Retreat materials

Seven pairs of 1024 × 1024 WebP textures from [Poly Haven](https://polyhaven.com/license), licensed [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Each name below refers to an sRGB diffuse texture. Its `-n.webp` companion is the tangent-space OpenGL normal map, loaded as data without color conversion. Set both maps to repeat on the same UVs.

| File | Source and artist | Tile edge | Direction and initial material settings |
| --- | --- | --- | --- |
| grass.webp | [Leafy Grass](https://polyhaven.com/a/leafy_grass) by Charlotte Baglioni | 2 m | Meadow ground with fallen leaves. Try #b8e4ae for a muted green, normal strength 0.6. |
| gravel.webp | [Stadium Limestone Gravel Floor](https://polyhaven.com/a/stadium_limestone_gravel_floor) by Dimitrios Savva | 2 m | Pale tan gravel, neutral tint, normal strength 0.85. |
| oak.webp | [Oak Veneer 01](https://polyhaven.com/a/oak_veneer_01) by Jenelle van Heerden | 1.83 m | Fine vertical V grain, medium warm tone, normal strength 1.8. |
| deck.webp | [Wooden Planks](https://polyhaven.com/a/wooden_planks) by Charlotte Baglioni and Dario Barresi | 2 m | Natural plank joints and grain run horizontally along U. Try normal strength 0.8. |
| linen.webp | [Rough Linen](https://polyhaven.com/a/rough_linen) by colormass and Rico Cilliers | 0.27 m | Neutral luminance of the fabric for tinting. Try 0.4 m for upholstery at viewing distance, normal strength 0.85. |
| roof.webp | [Blue Metal Plate](https://polyhaven.com/a/blue_metal_plate) by Rob Tuytel | 2.5 m | Charcoal luminance of painted metal with fine scratches. Two vertical seam lines per tile. Normal strength 1.2. |
| plaster.webp | [White Plaster 02](https://polyhaven.com/a/white_plaster_02) by Rob Tuytel | 1 m | Warm, lightly mottled plaster. Try 2 m per tile on broad walls, linear white multiplier 1.7 in dim light and normal strength 0.5. |

The files use the 1k diffuse and nor_gl JPEG releases. Both linen maps were scaled from 1024 × 1026 to 1024 × 1024 for consistency.

## Additional sources

- [Lilienstein](https://polyhaven.com/a/lilienstein) sky by Andreas Mischok and [Herringbone Parquet](https://polyhaven.com/a/herringbone_parquet) by Poly Haven, CC0.
- [Marble012](https://ambientcg.com/view?id=Marble012) by ambientCG, CC0.
- The Jucu design references provide the bedroom finish samples, upholstery, rug, cabinetry and terrazzo. The project includes only material swatches and adapted visualizations. The full reference set is kept outside the repository.
- The vehicle fronts use the supplied parking image. The side profiles and concept gallery are generated interpretations. Foliage atlases use the existing vegetation artwork. Original site and geometry from [Jucu Retreat](https://github.com/norbertdemeny13/jucu-retreat).
- See [audio credits](assets/credits.txt), [Three.js license](scene/THREE-LICENSE.txt) and the [font licenses](fonts/).

