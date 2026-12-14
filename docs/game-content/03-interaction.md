# 03 · Character interaction and menus

**Review question** — Does the player know whom they are talking to, whose item they are using and who will move when they select a group order?

## The two field menus

The following English labels follow the spatial order in the [MM1 field screen][nf4.ph_b] and the [Returns group menu][nr5.ph_n]. They describe the pictured layouts. Button prompts in the linked manuals are for Virtual Console.

```text
MM1 · eight commands             Returns · six commands
Talk       Board / Exit          Talk       People
Status     Items                 Search     Vehicles
Equip      Shells                BS         Group
Search     Mode
```

| Task | MM1 evidence | Returns evidence |
| --- | --- | --- |
| Face and speak | [Talk][nf5] reaches the person ahead, including across a counter or table. | [Talk][nr5] retains the rule. Default X is a direct shortcut. |
| Inspect | [Search][nf5] checks underfoot or ahead. Examples include boxes and vending machines. | [Search][nr5] covers the same spaces. When overlapping an empty vehicle with a driver already present, [Search can start a tow][nr4]. |
| Inspect a person | [Status and Equip][nf5] are top-level. A [preview][nf5.ph_g] shows the result of equipping before confirming. | [People][nr5.ph_d] contains Items, Equip, Status and Board/Exit. Default L opens People. The [status view][nr5.ph_g] includes role and title. |
| Inspect a vehicle | [Status][nf5] includes vehicle comparison. Shells has its own command. | [Vehicles][nr5] covers vehicles being driven or towed. Default R opens this menu. The choices are Items, Parts, Performance and C-unit. [Performance][nr5.ph_l] includes damage, remaining ammunition, part data and load. |
| Use or transfer | The [item chart][nf5.data_e] separates Use, Give and Discard. A person and a vehicle cannot exchange items through Give. | [Personal items][nr5.data_b] distinguish the item holder from the person who receives the effect. [Vehicle cargo][nr5] can be transferred to another vehicle. Some devices need switching on. |
| Board or exit | [All][nf5.ph_i] sits beside individual riders. The [manual][nf5] says that All reverses each member’s boarding state. One rider per vehicle. | [Group][nr5.ph_n] separates Board All from Exit All. Default Y opens individual boarding. The [manual][nr5] blocks boarding operations if a member stands on vehicle-ineligible terrain. |
| Review the journey | [Mode][nf5.data_f] includes Adventure Data and battle presentation options. [Adventure Data][nf5.data_g] records hunts, bounty results and a gold alert. | [BS][nr5.ph_c] occupies a top-level slot. Its [information chart][nr5.data_a] covers places, facilities, vehicle records, acquired items, storage, WANT, HUNT and other functions. Some programs need to be acquired. |

**Keep the meanings separate.** The [Returns C-unit screen][nr5.ph_m] pictures a Battle Panel Change entry. The [program description][nr7] says installed programs can be toggled and cannot be freely exchanged. These observations support separate layouts and switches. They do not establish a learnable skill system or exactly how far a battle grid can be rearranged.

## Proposed field interaction

Offer a context action plus a complete command menu. The field remains visible. A conversation identifies the speaker, a transaction identifies the recipient, and a party change identifies each person before and after.

```text
Field
  Interact    Talk / Search underfoot / Search ahead / Inspect vehicle
  People      Select member → Status · Items · Equip · Board or exit
  Vehicles    Select vehicle → Condition · Cargo · Parts · C-unit
  Group       Board eligible riders · Exit vehicles · Review tow
  Record      Places · Services · Fleet locations · Hunts · Claims
  Settings    Text speed · Motion · Sound · Controls
```

Keep Talk and Search independently accessible. When a clerk is behind a counter and an item lies at the Hunter’s feet, show both targets. A second press should confirm the named choice. Never infer permission to move a vehicle from an attempt to open a nearby crate.

### What each party member needs to see

The [FC role guide][fbase] distinguishes combat, driving and repair. The [Returns overview][nr4] identifies the Mechanic’s repair and Soldier’s combat strengths, while [Returns growth data][rparams] tracks the ratings independently. The following prompts are proposals.

| Decision | Keep visible | Example of a useful response |
| --- | --- | --- |
| Assign the Hunter | Name, role, driving rating, HP, vehicle, SP and existing driver. | Show who would be left on foot before a reassignment. A one-seat vehicle cannot accept a second driver. |
| Ask for a repair | Member, repair rating, kit, damage grade, eligibility and possible kit use. | For a wreck, compare an MM1 shop-only instruction against the [Returns Mechanic kit rule][rkit] at Repair 49 and 50. Keep odds unlisted until measured. |
| Assign the Soldier | On-foot combat rating, driving rating and available commands in the selected seat. | Show [the Returns buggy exception][nr10] where it matters. Avoid implying it works in every vehicle. |
| Talk to someone with party history | Name, speaker portrait if available, the visible party and the most recent event that speaker witnessed. | The early Soldier can recall the bar. A later recruit can ask about it. A solo Hunter can leave the conversation without a companion. |

### Character and service examples

| Situation | First response | What changes on a return |
| --- | --- | --- |
| Guard on the north road | On foot, explain the vehicle requirement. With a qualifying vehicle, acknowledge it. | Once open, keep the passage visibly open. In the Returns trial, instruct the player to use card C at the terminal. The [checkpoint guide][rcave] says Search alone produces a card error. |
| Mechanic at the Uriu house | Show the vehicle he is interested in and the consequences of accepting or declining. | The [FC guide][fmech] reports he may keep using it until recruited. The proposed decline returns control of the vehicle. Keep that behavior marked as an intentional change. |
| Soldier in Audrey | The [FC][fa] and [Returns][ra] guides cite 250 Hunter HP for the usual bar event. Confirm the exact current versus maximum HP test. | [FC reports][ftrick] and [Returns reports][ra] differ on late recruitment. Keep the early, late and absent cases separate. A late arrival cannot recall an unwitnessed farewell. |
| Hunter Office | A lead gives a region and a distinguishing feature. A defeated bounty becomes eligible for collection. | After payment, show the recorded result. [MM1 services][nf6] place collection at the office. A victory screen must not pay the same bounty again. |
| Family garage | Select a vehicle, show the damage and quote. Present ordinary conversation separately. | Keep the father’s [free service][fhome] accessible. Give [retirement][ffaq] its own explicit confirmation with Continue traveling initially focused. |
| Shop or dock | Select owner, compare current and resulting values, show cost and remaining funds. | Keep the last valid owner selected. Refresh money and capacity on confirmation. A [Returns rental][nr5] may disallow a part swap. Explain the restriction before purchase. |

### A mixed party exposes the difference

Assume the Hunter rides Mosquito and the Mechanic stands on an empty buggy. Both positions are vehicle-legal, with no towing or occupancy conflict.

| Order | Hunter after | Mechanic after |
| --- | --- | --- |
| MM1 All | On foot beside Mosquito | Driving the buggy |
| Returns Board All | Remains in Mosquito | Driving the buggy |
| Returns Exit All | On foot beside Mosquito | Remains on foot |

The MM1 result follows the manual. The two Returns rows interpret the explicit order labels under these preconditions. Verify mixed occupancy and partial failure on a running copy. **Proposal** — keep separate Board All and Exit All commands. Show the change beside each name. If the group cannot complete the request, explain why, leave the group unchanged and offer individual selection. Do not make every successful boarding require an extra dialog.

### Save and exit

Both [FC][nf3.data] and [Returns][nr3.data_a] illustrate Continue, New, Copy and Erase in their start menus. [FC services][nf6] and [Returns services][nr8] describe saving in town. For a later frontend, keep the selected slot, location and party visible. Confirm a destructive erase using the slot name. Back should leave the original intact. Treat automatic saving and resuming mid-battle as separate decisions.

### Input and focus proposal

| Intent | Keyboard | Touch | Focus on return |
| --- | --- | --- | --- |
| Travel or navigate | Arrows or WASD | Direction pad or tap a visible choice | Retain facing when closing a panel. |
| Interact or accept | Enter or Space | Named action or selected option | Return to the same speaker, item or menu row. |
| Open all commands | Q or the visible Menu control | Menu | Restore the last available command. |
| Back | Escape | Back | Close one level. Leave money, stock and assignments unchanged. |
| Review people, fleet or record | P, V or M while on the field | Labeled shortcuts in Menu | Return to the same member or vehicle. |

For a browser, reserve Tab for standard focus navigation. Use a remappable menu key that does not displace browser navigation. A key that advances text must be released before it can accept a new purchase, discard or retirement prompt.

## Review checks

1. Reach the clerk across a counter, search a plot and inspect an empty vehicle. Each target should have its own verb. Cancel each action once.
2. Preview a part for a nearly full vehicle. On the [MM1][nf8] and [Returns][nr7] armor scale, a 0.50 t increase costs up to 50 SP of possible armor at capacity. Show the new limit separately from current SP. Confirm no silent loss on cancel.
3. Try the mixed group above, then put one member behind a vehicle barrier. A failed group request must leave everyone in a predictable place.
4. Talk to the father after a return. Repair, talk, decline retirement and go outside. No ending should trigger merely because the final encounter was won.

---

[Contents](README.md) · [Turn-based combat](04-battle.md)

[nf4.ph_b]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_04/04_ph_b.gif
[nr5.ph_n]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_n.gif
[nf5]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_05.html
[nr5]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_05.html
[nr4]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_04.html
[nf5.ph_g]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_g.gif
[nr5.ph_d]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_d.gif
[nr5.ph_g]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_g.gif
[nr5.ph_l]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_l.gif
[nf5.data_e]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_data_e.gif
[nr5.data_b]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_data_b.gif
[nf5.ph_i]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_ph_i.gif
[nf5.data_f]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_data_f.gif
[nf5.data_g]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_05/05_data_g.gif
[nr5.ph_c]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_c.gif
[nr5.data_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_data_a.gif
[nr5.ph_m]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_m.gif
[nr7]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_07.html
[fbase]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E5%9F%BA%E6%9C%AC%E6%83%85%E5%A0%B1
[rparams]: https://metalmaniax.com/index.php?MMR/DATA/%E5%90%84%E3%82%AD%E3%83%A3%E3%83%A9%E3%83%91%E3%83%A9%E3%83%A1%E3%83%BC%E3%82%BF
[rkit]: https://metalmaniax.com/index.php?MMR/DATA/%E4%BA%BA%E9%96%93/%E3%83%A1%E3%82%AB%E3%83%8B%E3%83%83%E3%82%AF%E3%82%AD%E3%83%83%E3%83%88
[nr10]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_10.html
[rcave]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E5%8C%97%E3%81%AE%E9%96%A2%E6%89%80
[fmech]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%82%A6%E3%83%AA%E3%82%A6%E3%81%98%E3%81%84%E3%81%95%E3%82%93%E3%81%AE%E3%81%84%E3%81%88
[fa]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%82%AA%E3%83%BC%E3%83%89%E3%83%AA%E3%83%BC
[ra]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%82%AA%E3%83%BC%E3%83%89%E3%83%AA%E3%83%BC
[ftrick]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E8%A3%8F%E6%8A%80
[nf6]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_06.html
[fhome]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%AA%E3%82%AA%E3%83%A9%E3%83%89
[ffaq]: https://metalmaniax.com/index.php?MM1/FAQ
[nf3.data]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_03/03_data.gif
[nr3.data_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_03/03_data_a.gif
[nr8]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_08.html
[nf8]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_08.html
