# Metal Max · Game content review

**MM1 on Famicom and Metal Max Returns on Super Famicom** · 14 December 2026

Start with a trip out of Riorado. The Hunter earns a vehicle, passes a checkpoint, leaves the vehicle outside a narrow passage and gets into trouble on foot. The trip back tests whether the player understood the road, the party and the cost of leaving a vehicle behind.

| Design review | What to keep from MM1 | What to examine in Returns | First decision |
| --- | --- | --- | --- |
| [01 · Maps and travel](01-maps.md) | Travel on foot and by vehicle creates different routes. | Terminals, camps, the east–west line and later access to the home transfer room. | Keep the early trip home. Treat the subway as a separate route choice. |
| [02 · Art direction](02-art.md) | Distinct terrain edges, prominent actors and readable small silhouettes. | Ruined interiors, region backgrounds and clear panel focus. | Try original top-down pixel art with a separate, scalable text layer. |
| [03 · Characters and menus](03-interaction.md) | Talk across a counter, search the ground and choose an individual rider. | Separate people and fleet menus, direct shortcuts and explicit group orders. | Compare a mixed party before confirming a group order. |
| [04 · Turn-based combat](04-battle.md) | Give orders to the party, choose enemy groups and manage separate HP and SP. | Switch command panels, surface defensive choices and display remaining uses. | Keep orders editable until the final choice. Compare the two defeat destinations independently. |

These are **recommendations for review**. All thirty earlier comparison items remain open. This pass changes no game logic, narrative decisions or review selections.

## One trip to review all four areas

This is a proposed review sequence. The last three steps use a separate mixed-party situation to isolate the rules. They do not imply that all companions or vehicles are available at the first checkpoint.

| Step | Player intent | Visible evidence of a good design |
| --- | --- | --- |
| 1 | Leave Riorado, also called Rado in the manuscript. | A local road, the south cave and a guarded crossing can be distinguished without a quest arrow. |
| 2 | Return from the cave in Mosquito. | The portrait or name remains the Hunter’s. The field silhouette and SP now identify the vehicle. The guard’s response changes. |
| 3 | Look for a lost item in Negi. | The player can inspect the current plot or the one ahead. Searching does not automatically collect every hidden object nearby. |
| 4 | Stop a mixed party at a walking section. | The map names the stopping point. The party preview shows who will step out and which vehicles will remain. |
| 5 | Fight with a driver and a companion on foot. | Switching actor changes the legal commands and highlights the appropriate resource. Editing a target spends nothing. |
| 6 | Lose the fight, then plan a return. | The player can locate separated people, a stranded vehicle and the nearest viable service independently. |

## Evidence and scope

**Manual** denotes Nintendo’s Japanese Virtual Console instructions, including command charts supplied as figures. **Screen observation** describes the pictured frame only. **Guide** denotes an edition-specific METAL MAniaX map, route or data entry. **Proposal** and **review check** describe new design work. Each chapter links the evidence beside the claim.

The source editions are the [1991 original][nf1] and [1995 remake][nr1]. The Virtual Console button prompts refer to its controllers. The English labels here are working translations. The English manuscript, its nicknames and its alternative endings supply no evidence for a game rule. The camp counts come from map legends. No tile counts, animation timings, random encounter rates, patch-specific behavior or ROM internals were measured.

The four chapters cover the requested design decisions. They are independent of an engine choice and do not require a new map, sprites or a playable build to review.

[nf1]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_01.html
[nr1]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_01.html
