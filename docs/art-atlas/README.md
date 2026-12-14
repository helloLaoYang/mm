# Field atlas · MM1 and Returns

Open [the sprite viewer](index.html) or [the world survey](world.html) locally. Keep the `textures` directory beside the viewer. Both pages work offline. External guide links require a connection. The later sheets contain story spoilers.

This study starts with MM1 on the Famicom. It uses Returns on the Super Famicom to check additions. The artwork consists of new still concepts made with built-in ImageGen. The [prompt log](prompts.md) records the selected sheets. The study includes no ROMs, ripped sprites, screenshots or map images from the guides.

## Reading the cast at a distance

Inspect the party from behind first. The Hunter’s red scarf crosses the shoulders. The Mechanic has a cap and crossed straps. A high copper ponytail changes the Soldier’s outline even when her vest is hidden. The world can stay quiet while the people carry the strongest color accents.

The lighting reference is the warm rim light and cool shadow separation in *Octopath Traveler II*. A narrow warm highlight picks out a boot, a lens or a roof. The overhead map keeps broad ground shapes. Depth of field, scenery at the camera edges and deep cast shadows would obscure entrances. Leave them out of the map review.

| Sheet and order | Frames | Designs | Subjects |
| --- | ---: | ---: | --- |
| [Party](textures/party.png) | 12 | 3 | Hunter, Mechanic, Soldier. Each row faces south, west, east and north in that order. |
| [Story cast](textures/cast.png) | 8 | 8 | Red Wolf, Nina, Father, Sister, Dr. Minch, Tsumaku, Morina, Nana. |
| [Vehicles](textures/fleet.png) | 8 | 8 | Mosquito, Wild Buggy, Van, Armored Car, Panther, Tiger, R-Wolf, K-Tiger. The order follows the [FC chassis list][fleet]. |
| [Town NPCs](textures/locals.png) | 8 | 8 | Checkpoint guard, produce merchant, farmer, records clerk, ferryman, innkeeper, hunter office agent, garage assistant. These are proposed service roles. |
| [Bounties A](textures/wanted-a.png) | 8 | 8 | Salmonella Gang, Dos Piranias, Mad Muscle, Mammoth Tank, Mr. Kamikaze, Mukaderon, Gomez, Dust Franken. The pair shares one listing. |
| [Bounties B](textures/wanted-b.png) | 8 | 8 | Salmonella Boss, Rommel Ghost and Bad Valdes finish the FC list. Dr. Rafflesia, Beetora, Brass Banshee, Zeppelin and Rodriguez are the five Returns additions. |
| [Regular encounters](textures/wildlife.png) | 8 | 8 | Wandering Can, Cannon Hopper, Bio Snail, Patrol Bee, Hippo Gun, Octotank, Gold Ant, Frogman. |
| [Special encounters](textures/special.png) | 4 | 4 | Bionic Pochi, Wardrobe Beast, Mutant Alligator, Noah. |
| **Total** | **64** | **55** | The additional nine frames show the three party members from three more directions. |

The [MM1 guide][fc] and [Returns guide][sfc] list eleven and sixteen bounties respectively. The viewer groups them by first appearance across those two lists. The [FC monster index][monsters] separates ordinary, wanted and fixed encounters. Ordinary and fixed sheets are samples. The cast uses role names from the study. English names are working labels. Costumes, poses, colors and suggested scale are design choices.

## Using a frame

Select a group, then a card. **Fit** enlarges the silhouette to inspect edges. **1×** shows the proposed logical height on the cards where space permits. The detail panel stays enlarged. Compare **Dusk**, **Sand** and **Grid** to spot thin edges and transparency. **Anchors** shows a red cross for each reference point and a dashed ground line. The PNGs contain none of these marks.

[atlas.json](atlas.json) is the texture index. Use the frame key, such as `hunter-west`, `red-wolf` or `r-wolf`. Group by `design` to find all views of a subject. `red-wolf` is the person and `r-wolf` is the vehicle. The 8-bit RGBA sheets have uneven spacing. A uniform grid cut would clip some silhouettes.

- `frame.x` and `frame.y` start at the top left of the sheet. `frame.w` and `frame.h` include padding. Right and bottom limits are exclusive.
- `anchor` is local to the frame and measured in source pixels. Most people use their foot contact. Vehicles and hovering creatures use a projected center. `lift` raises a hovering subject above its ground line.
- `displayHeight` is a suggested display size for comparing silhouettes. These drawings still need work at the final game resolution. No collision size follows from the art.
- The compact viewer offers the original **Sheet PNG** and **Atlas JSON**. The separate single-file edition also offers **Frame PNG** for an individual transparent region. Open `index.html#hunter-north` to select the Hunter’s rear view directly.

For a review surface with the standing point at `gx, gy`, use the following placement. Round only at the final draw.

```js
const sprite = atlas.frames["hunter-west"]
const { frame, anchor, displayHeight, lift } = sprite
const scale = displayHeight / frame.h
const left = Math.round(gx - anchor.x * scale)
const top = Math.round(gy - lift - anchor.y * scale)
context.imageSmoothingEnabled = false
context.drawImage(
  images[sprite.sheet], frame.x, frame.y, frame.w, frame.h,
  left, top, Math.round(frame.w * scale), displayHeight
)
```

The frames preserve the generated PNGs. A contour check at alpha 36 out of 255 found at least four pixels of padding around each subject. No rectangles overlap. Faint alpha values up to 11 remain outside the rectangles. This review does not guarantee a clean indexed palette or a hand-aligned pixel grid. Only the party has four directional views. Each other subject has one pose. Walking, turning vehicles and battle motion remain unillustrated.

## World survey

The [landmark data](world.json) records the approximate centers of visible guide symbols. Coordinates start in the upper left of each published diagram. The [FC map][world-fc] measures 538 × 525 guide pixels. The [SFC map][world-sfc] measures 528 × 525. Matching by place preserves identity when a letter, number or symbol changes. The survey uses simplified terrain bands. Its colors describe geography only. Collision, travel time and the percentage of traversable land cannot be inferred here.

| Legend | Towns | Dungeons | Camps | Facilities | Distinct keys | Marker positions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MM1 | 14 | 13 | 6 | 14 | 47 | 49 |
| Returns | 14 | 15 | 9 | 14 | 52 | 56 |

1. **Riorado.** Compare both caves, the North Checkpoint and Negi. The south entrance is close to town, offset slightly east. Keep the field open on the way toward Pobre Ople and the long eastern trip to the Coastal Factory. Returns places an extra camp near North Cave.
2. **East coast.** The Tidal Cave has two guide marks. The harbor is a detour. Preserve the water gap and leave room to approach the coast from more than one direction wherever the original terrain allows.
3. **Crossings.** The ferry has two marked banks. The [Returns east–west railway][rail] has three surface approaches. Keep each set linked under one key. The Radio Tower trip uses the subway south of Eden. The Sol legend covers the sewers and also refers to Devil’s Tower in Returns.
4. **West.** Keep the large western desert intact. Compare Hell Gate, the western village and the camp changes. Four camps appear only in Returns and one FC camp is missing from that guide.

Use the legend toggles to isolate an entrance type. Select a symbol to see both guide keys. **Find a place** jumps to the world view and enables its layer. The pages embed their JSON for offline access. Keep the embedded data in sync when editing the separate files.

[fleet]: https://metalmaniax.com/index.php?MM1/DATA/戦車
[fc]: https://metalmaniax.com/index.php?MM1/攻略/攻略ガイド
[sfc]: https://metalmaniax.com/index.php?MMR/攻略/攻略ガイド
[monsters]: https://metalmaniax.com/index.php?MM1/DATA/モンスター
[world-fc]: https://metalmaniax.com/index.php?MM1/攻略/攻略ガイド/世界地図
[world-sfc]: https://metalmaniax.com/index.php?MMR/攻略/攻略ガイド/世界地図
[rail]: https://metalmaniax.com/index.php?MMR/攻略/攻略ガイド/東西線+地下鉄跡
