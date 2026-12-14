# Rado · street and interior review

14 December 2026 · Chapter 1 of *Coming Back Empty?*

Rado is the manuscript name for Riorado. The street plan below describes relative positions in the Chinese NES version of MM1. North is up. Spaces indicate connections and approximate order only.

```text
                                       North fence
                            Bar        Inn     Transit     Laboratory
                             |          |         |             |
             +---------------+----------+---------+-------------+
West water   Outfitters    West lane           East lane    East water
             Hunter Office    |   Family garage    |          |
                 |            |        |           |          |
                 +------------+--------+-----------+----------+
                                       |
                                  Southern road
```

## What the NES run established

The reference was the [Chinese NES file supplied for the study][source]. Its SHA-256 is `9308e9216f2eb468a7825d49f2f6f9e1310b263dba8b6050f583eb0ddef94c34`. I started a new game, followed the family downstairs and walked both sides of the garage. I checked the entrances against the interiors and sampled the shop, record clerk and transit conversations. The observations used a local JSNES run with mapper 74 support. During the first northward walk, restored video memory showed repeated water. I reset the nametable mirroring after loading the observation state, walked the streets again and checked the doors individually. I did not use the corrupted view as evidence.

| Place | Direct observation | Corroboration or limit |
| --- | --- | --- |
| Garage and home | Breakfast takes place upstairs. The stair is on the left. The lower workshop opens south toward the road out of town. The east passage leads to eight numbered bays in four pairs. | The [FC guide][guide] places the family on 2F, vehicle services on 1F and 7 G in the left room. I did not verify a rental trigger in the run. |
| West side | Two green-roofed fronts sit by the water. The upper one has two counters. The counter on the right sells personal supplies. The lower building has a record clerk and a red vending machine. | The guide identifies the combined equipment and goods shop and places the Memory Center inside the Hunter Office. |
| Northern street | The bar sits northwest of the garage. Continue east to the inn, transit entrance and the laboratory beside the graves. A man at the transit entrance mentions the tunnel and blocks entry. | The guide identifies Dr. Minch, the inn’s three rates, massage and the initial transit restriction. |
| Pub and cave | The taproom has a long left counter and small tables. | The guide says that talking with Wolf here is optional and that he leaves after South Cave. The cave episode was not replayed in this layout check. |

## Playable interpretation

| Area | Player interactions |
| --- | --- |
| Street | Enter the buildings, speak to residents, inspect the freight cards or leave by the southern road. Both lanes reach the northern street. Water, buildings, fence lines and furniture shape movement. |
| Garage | Dad pays wages once and repairs a vehicle brought into the bay. There is a supply counter, storage and a level reader. The west stair reaches home and the east door opens the numbered shed. |
| Home | Rest with Sis, inspect the wardrobe or open the box once. At the table the Hunter can take the morning shift and reach an independent ending. Continuing play from that ending leaves other stories open. |
| Parking | The eight numbers mark the original arrangement. One vehicle is active at a time. The clerk offers a temporary loan during the road accident separation. |
| Shops and office | The left counter equips or buys back gloves and boots. The right counter trades supplies. The office has bounty news, manual records and a vending machine. |
| North street | The inn offers three prices and massage on a shared playable floor. The lab restores health. Transit is closed in this build. The bar conversation can be skipped. |
| Basin and cave | The wide basin has a north landmark, checkpoint and southern entrance. White flags lead past an upper chamber to a lower gallery. The vehicle becomes available after the encounter. |

The morning shift, wages, board, lettered dialogue, prices, relief loan rule, simplified services, combined inn floor, two cave floors and interregional freight travel belong to this adaptation. The eight parking spaces do not imply eight independently controlled vehicles. The [FC guide][guide] gives a different rental condition involving an immobilized vehicle. The story uses the road accident because the prototype has no individual component failure system.

## Movement and contact

Rado has twelve connected areas including the basin. The twenty-two directed thresholds share a landing point with each room definition. A movement step triggers the crossing. A held direction pauses on arrival until the player releases it or changes direction. The transfer station guard remains a conversation.

The foot position determines contact. The party uses one cell on foot. A moving or parked hull uses two side-by-side cells in this region. A walker reserves both cells during a stride and pauses beside the party. The pond child, driver, traveler, shopper, rookie and guest each have a short local walk. In conversation, residents pause. Furniture, terminals, water, bridge edges, the garage stacks, freight, rock and the parked hull block entry. A record on a newly blocked cell reopens at the nearest free cell.

The cast uses articulated 2.5D pixel models. Rigid patches from the original character sheets move at the shoulders, elbows, hips, knees and boots. The hunter's scarf follows the stride. The hound's head, tail and four legs have separate pivots. The service bay has a green terminal, a brass-trimmed storage chest and an east passage. The north sinkhole is an inspection site. Enter the south tunnel through the sandstone ridge from its lower edge. Both ends of the ridge are open.

## Commands and encounters

The [MM1 command screen](https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_04/04_ph_b.gif) informed the two-column arrangement. The [Returns party menu](https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_d.gif) informed the separate group and vehicle windows. The [Returns combat view](https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_ph_a.gif) informed the opposing sides and lower command panel. The following commands, prices, timing and encounter rates belong to this game.

| Field | Equipment and party | Battle | Other battle orders |
| --- | --- | --- | --- |
| Talk | Items | Attack or Pulse | Supply |
| Search | Equipment | Guard | Examine |
| Board or Get out | Status | Role ability | Flee |
| Map | Vehicle | | |

Confirm on open ground, Q or LB opens field commands. The same confirm button near a person or object acts directly. Equipment toggles the Hunter's gloves and boots. Status lists the active bonuses. Vehicle shows the driver and boarding or towing choices. Escape or Menu opens system functions. Shop confirmation displays the new balance. Cancel returns to the selected row without moving goods or money.

| Area | Random opponents | Minimum safe steps on entry | Chance per eligible step |
| --- | --- | --- | --- |
| Basin | Walking can, patrol bee, hopper | 8 | 10.5% |
| White flags | Gold ant, bio snail | 3 | 19% |
| Lower gallery | Bio snail, hopper | 3 | 19% |

Blocked moves, door crossings and standing still cannot start a random fight. Adjacent interactions take priority. After a fight the basin grants nine quiet steps and the cave grants five. Wild victories pay the opponent's power plus two gold. They leave rank, one-time rewards and story events unchanged. Fleeing the gallery encounter leaves the vehicle in place.

The opening wipe lasts 580 ms. Commands resolve one by one. A normal action lasts 550 ms, guard lasts 360 ms and the counter lasts 590 ms. Health and armor change at contact. The 500 ms return wipe finishes before the game grants rewards or resumes a scene. Input during either wipe or a committed action cannot submit another order.

## Freedom of movement

- A fresh journey starts outside the workshop after a skippable four-shot opening. The film can be replayed from the title without altering records.
- Every region is selectable on the road map. An event is offered at the place the player inspects when its own conditions hold. Returning to a region preserves completed conversations, cleared encounters and persistent landscape changes.
- The local map labels places, the party and a vehicle parked in the same area. The journal reports past events. There are no objective arrows, route lines, suggested destinations, distances, or active quest selections. The manuscript order lives in the test helper.
- The Hunter can refuse freight, skip the bar, return for wages, help Morina before meeting the crew or go home. A vehicle is needed for the guard to pass the Hunter. The freight caravan offers separate transport.
- The street art, collision masks and room transitions were authored for this game. No game ROM, extracted tile graphics, source screenshots, emulator states or source game music ship with it.

[source]: https://github.com/mengfei523060/nesrom/blob/master/%E9%87%8D%E8%A3%85%E6%9C%BA%E5%85%B5.nes
[guide]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%AA%E3%82%AA%E3%83%A9%E3%83%89
