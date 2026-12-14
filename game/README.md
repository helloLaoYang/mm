# Coming Back Empty?

An original road story adapted from the [manuscript](../books/README.md). Choose where to go and which stories to take part in. [Rado](rado.md) includes two garage floors, an eight-bay shed, a shop, an office, a bar, an inn and a laboratory. Other regions retain their smaller field layouts. The local map shows geography and the journal recalls events.

## Build and play

Run `node game/build.mjs /path/to/road.html` from the repository root with Node 22 or later. Open the resulting file in Edge. The HTML contains the game, artwork and score. It requires no server or external requests.

| Action | Keyboard | Xbox standard layout |
| --- | --- | --- |
| Move or choose | WASD or arrows | Left stick or D-pad |
| Talk, inspect, confirm or advance one shot | Z, E, Space or Enter | A |
| Back, skip the film or undo an order | X or Backspace | B |
| Park or board nearby | C | X |
| Local map and journal | M | Y |
| Road map and interregional travel | R | RB |
| Menu, save, load, settings and title | Escape | Menu |
| Switch English and Simplified Chinese | L | View |
| Mute or unmute | V | Settings |
| Adjust sound levels in Settings | Left and right | Left and right |

Focus the page and press a controller button. The browser needs a standard Gamepad API mapping. Input hints follow the last device used. Some browsers require a keyboard or pointer action to start Web Audio. The title, opening, street, bar, road, cave, combat and victory each have an original loop. Music and effects have separate volume settings.

Continue opens the autosave. Load record also lists three manual slots. Starting over replaces the autosave after confirmation. Replaying the opening leaves every slot untouched. Storage is local to the browser and file location. Keep the HTML path stable. If storage is unavailable, records last until the page closes.

## Travel and encounters

Stand on an entrance or next to it. Face a person or counter to choose between nearby interactions. Park before entering a pedestrian room. The tow service works on vehicle-accessible ground. Changing regions by freight brings the vehicle to the arrival point. Ordering a turn commits it after the last active member confirms. The Hunter can mark an opponent, Kit can restore armor or health and Jo can rally the party.

There is no quest tracker. Conversations, choices and physical conditions open individual events. Different stories can overlap. The morning shift at the family table is available before taking any job. At a chapter close the player can stay in the region. After an ending the player can continue exploring.

## Development

The numbered modules in [chapters](chapters/) contain dialogue, encounters and local conditions. [Rado’s areas](rado.mjs) define rooms, walkable rectangles, doorways and street residents. Text pairs use English first and Simplified Chinese second. [Story checks](continuity.md) cover dependencies and adaptations. See the [field atlas](../docs/art-atlas/README.md), [location sheets](art/prompts.md) and [scene art prompts](art/scene-prompts.md).

Run `node --test game/test/01.test.mjs game/test/front.test.mjs` for Rado and the opening or `node --test game/test/*.test.mjs` for the shared journey. The tests walk the collision maps using normal actions. The test helper follows the manuscript when a specific order is useful. Other tests deliberately take different routes. Controller inputs are synthetic.
