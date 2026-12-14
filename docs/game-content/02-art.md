# 02 · Art direction and screen composition

**Recommendation for review** — Draw new top-down pixel environments and small, distinct party silhouettes. Keep text and control prompts on a scalable layer. Use MM1’s clear terrain boundaries and the regional cues visible in Returns.

## Read the actual frames

Each link opens an illustrated figure from Nintendo’s manuals. These observations describe still frames. The figures do not establish original canvas size, native tile dimensions, frame rate or animation length.

| Subject | MM1 frame | Returns frame | Decision the art must support |
| --- | --- | --- | --- |
| Overworld | [Field and town][nf4.ph_a] use repeated tree crowns, dark mountain edges and a stepped blue shoreline. A tan path leads into the settlement. | [Field and street][nr4.ph_b] show broken grass coverage, weathered ground, stone edges and a line of people and vehicles. | Recognize the next entrance and distinguish following vehicles from decoration. |
| Traversal | [Terrain key][nf4.data_a] gives different silhouettes to stops, ladders, steps and debris. [Cave][nf5.ph_h] isolates a brown crate against blue rock. | [Vehicle stops][nr4.ph_f] contrast scattered rubble with a repeated row of posts. [Interior][nr4.ph_g] shows a message over low-light terrain. | Decide what a vehicle can cross, what can be searched and where a person can walk. |
| People and shops | [A resident on the street][nf5.ph_a] stays visible above a gray command rail and black message area. Signs are short and prominent. | [Conversation][nr5.ph_a] uses a dark blue window with a pale rim. [Party menu][nr5.ph_d] keeps the small party visible behind offset panels. | Keep speaker, facing direction and selected service clear even with a long translation. |
| Inventory | [Equipment preview][nf5.ph_g] places the changes above a pointing hand. [Status][nf5.ph_c] separates current equipment and attributes. | [Vehicle inventory][nr5.ph_j] nests the selected list above the vehicle and operator panels. [Status][nr5.ph_g] displays a title and role. | Keep the current owner in view while the player examines an item or changes panels. |
| Combat | In the [battle diagram][nf7.ph_a], enemies occupy the left, the party the right. A black field leaves the lower command area and HP or SP figures distinct. | In the [battle diagram][nr6.ph_a] a horizon and textured terrain sit behind the same opposing sides. A framed panel overlaps the lower status area and shows remaining uses. [Cave result][nr6.ph_d] uses a different background. | Recognize the active member, target group, environment and affected resource in a single glance. |

## Proposed visual language

**World first.** Use a stable overhead camera and a consistent walking grid. Author the first comparison with a 16-pixel ground unit and a 320 × 180 logical art surface. These are trial values. Show 20 ground units across. Allow for partially visible tiles at the upper and lower edges. Render the text at display resolution, use integer scaling for the art where it fits and keep the camera on whole art pixels. A narrow display can show fewer columns while preserving the next decision and the nearest exit.

**Three scales.** On the overworld, use a single recognizable landmark for a town. On a town street a door, a counter edge and a person each occupy readable spaces. In battle, replace map icons with larger original profile views. A creature must remain recognizable beside a second member of the same group. No source sprite or map tracing is needed.

| Place | First read | Supporting detail | What to keep clear |
| --- | --- | --- | --- |
| Riorado garage | Wide bay, dark opening, bright service sign. | Patched corrugated roof, repaired masonry, lamp over the desk. | Leave the approach open. A person and a vehicle should each have an obvious stopping point. |
| Negi field | Rows of soil and a single farmhouse. | Turned earth roughens after a search. | The cue describes an action already taken. Avoid highlighting the correct hidden plot. |
| Port Slum | Open lot facing water. | Faded canvas and uneven repairs around the stalls. | A sold vehicle leaves a clear gap. The gap cannot resemble an interactable vehicle. |
| Corona | An upright landmark seen across the gap, then a fallen crossing. | Debris and worn approach on each bank. | The change must be legible at both map scales. Redraw the entrance and update the collision together. |
| Underground line | A broken rail rhythm at the buried train. | Pooled light near a ladder, unlit concrete farther away. | Distinguish a parking point, a pedestrian opening and a solid wall by shape. |
| Late ruins | Pale rock, long shadows and a sparse skyline. | Wind, fabric or a distant moving light. | Preserve silhouette contrast under the brightest sky and the darkest cave. |

### Party and interface

- **Hunter** has a compact stance and a broad goggle band. **Mechanic** has a square pack and asymmetrical sleeves. **Soldier** has a tall, forward stance and a cropped jacket. Check the rear-facing silhouettes in a queue. Hair color alone is insufficient.
- Give each vehicle a distinct footprint and roof line. A towed vehicle needs a visible link and a tow label in the record. An empty vehicle has no rider badge. A red finish alone never identifies Wolf’s vehicle in the interface.
- Retain one persistent selection shape, such as a solid wedge and a bright outline. A softer border marks the parent panel. Dim an unavailable action while keeping its label and reason readable.
- Preserve the active speaker’s feet and the target tile. Move the dialogue box between upper and lower edges when needed. Use full labels before abbreviating long text. Keep text out of the artwork so a font or language change does not require redrawing it.

### Proposed palette

These values form an original interface trial. Ratios use relative luminance against opaque ink `#101C29`. They do not describe sampled console colors or guarantee legibility over a transparent scene.

| Role | Color | Contrast on ink | Second cue |
| --- | --- | --- | --- |
| Body and numbers | `#F8F1DF` | 15.28 to 1 | HP and SP labels with separate rows |
| Current focus | `#F8BE5D` | 10.26 to 1 | Pointer plus outline |
| Vehicle SP | `#89D7CA` | 10.36 to 1 | Vehicle badge and stepped bar |
| Danger or loss | `#FF9683` | 8.15 to 1 | Warning shape and signed change |
| Secondary information | `#A4B4C2` | 8.10 to 1 | Smaller caption in a fixed location |

### Motion and review checks

Use a short step for movement, a clear swap of person and vehicle silhouettes for boarding and a localized response on the affected battle group. A reduced-motion option should preserve the final position, the consequence and the text record. Avoid teaching a route or a battle rule solely through a flash.

1. Inspect a grayscale crop at the intended display size. Point out a footpath, a vehicle barrier and a searchable object. Repeat with the convoy covering part of the path.
2. Compare a bright shoreline and dark cave behind the same battle selection. The group, current actor, HP and SP must still be legible.
3. Expand a character name and item description and enlarge the font. The selected owner, value change and cancel action must remain visible. Check both touch and keyboard focus.
4. Review one town, one crossing and one mixed encounter before commissioning a full tileset. The low-cost decision is whether the same shapes work across all three.

---

[Contents](README.md) · [People and menus](03-interaction.md)

[nf4.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_04/04_ph_a.gif
[nr4.ph_b]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_04/04_ph_b.gif
[nf4.data_a]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_04/04_data_a.gif
[nf5.ph_h]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_h.gif
[nr4.ph_f]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_04/04_ph_f.gif
[nr4.ph_g]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_04/04_ph_g.gif
[nf5.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_a.gif
[nr5.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_a.gif
[nr5.ph_d]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_d.gif
[nf5.ph_g]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_g.gif
[nf5.ph_c]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_c.gif
[nr5.ph_j]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_j.gif
[nr5.ph_g]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_g.gif
[nf7.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_07/07_ph_a.gif
[nr6.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_ph_a.gif
[nr6.ph_d]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_ph_d.gif
