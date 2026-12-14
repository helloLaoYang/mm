# Coming Back Empty?

An original, playable road story adapted from the [manuscript](../books/README.md). Each chapter is a regional field with an objective, local encounters and conversations. Optional crates and roaming encounters stay cleared for the rest of that chapter. Walking, driving, turn orders, courier jobs and story choices share a local save.

## Build and play

Run `node game/build.mjs /path/to/road.html` from the repository root with Node 22 or later. Open the resulting HTML file in Edge. It contains all game data, art and code. The build uses the Node standard library. There are no external requests. Keep the file path stable for saves. If browser storage is disabled, progress lasts until the page closes.

| Action | Keyboard | Xbox standard layout |
| --- | --- | --- |
| Move or choose | WASD or arrows | Left stick or D-pad |
| Talk, inspect, continue, issue order | Z, E, Space or Enter | A |
| Back or undo queued order | X or Backspace | B |
| Park or board nearby | C | X |
| Field map and journal | M | Y |
| Menu and save | Escape | Menu |
| Switch English and Simplified Chinese | L | View |
| Toggle interface sounds | V | Use the sound button |

Press a button on a connected controller with the page focused. The browser must expose a standard-mapped controller through the Gamepad API. The input hints follow the last device used.

The gold marker points to the next stop. Stand on the entrance cell or one step away. Blue-green is the party position on the map. Green dots are optional supply crates. A parked vehicle stays where you left it. A tow is available on open ground. Turn orders can be changed until the last active member confirms. The Hunter can mark an opponent, Kit can restore armor or health, and Jo can rally the party. Armor absorbs losses before personal health. Restocking and accident recovery are deliberately forgiving in this edition.

## Development

Each numbered module in [chapters](chapters/) owns the chapter layout, dialogue, encounters, progression and visual details. Text pairs use English first and Simplified Chinese second, separated by a vertical bar. [Story checks](continuity.md) track the important dependencies and adaptations. The party art comes from the [field atlas](../docs/art-atlas/README.md). [Location art](art/prompts.md) has a separate atlas. Map sizes are compressed for travel and are not measurements of a console map.

Run `node --test game/test/01.test.mjs` for a single chapter or `node --test game/test/*.test.mjs` for the game. The route helper walks through the collision map and uses the same commands as the player. Controller inputs in these tests are synthetic.
