# 04 · Turn-based combat

**Review question** — Before committing, can the player tell who will act, which enemy group is selected, what the action costs and which state will matter after the round?

## What the manuals show

In [MM1][nf7] and [Returns][nr6], the player gives commands to the party. The characters, vehicles and enemies then act. A new command phase follows if the encounter continues. The order in which the player enters choices is distinct from the order of resolution. The [FC guide][fbase] lists speed as one influence. The exact formula, ties, surprise rules and automatic retargeting are open.

The diagrams below are English readings of the published command screens. The technical labels are menu categories from the games. They make no claim about real vehicles.

```text
MM1 on foot · 2 × 2            MM1 aboard · 2 × 3
Attack    Equip                 Main       Item
Item      Support               Secondary  Shell
                                S-E        Support

Returns on foot · 2 × 3        Returns aboard · example 3 × 3
Attack    Run                   Main       Run        Exit
Item      Guard                 Secondary  Guard      Cover
Equip     Board / Exit          S-E        Special    Item
```

Check the [FC foot panel][nf7.ph_b], [FC mounted panel][nf7.ph_c], [Returns foot and vehicle examples][nr1.ph_b] and [Returns annotated panel][nr6.ph_a]. The Returns layout is an example. The [C-unit menu][nr5.ph_m] also shows an option to change the battle panel.

### Commands and turn cost

| Choice | MM1 | Returns | Design consequence |
| --- | --- | --- | --- |
| Attack | Choose an enemy group when several groups are present. The [shop chart][nf6.data_c] distinguishes ONE and GROUP. | Choose a group when multiple groups are present. | Distinguish which group is targeted from how many of its members can be affected. Avoid promising manual selection of one exact enemy unless verified. |
| Personal item | The [foot chart][nf7.data_a] explicitly disallows using the carried item on another companion in battle. | The [foot chart][nr6.data_a] says to choose a carried item. It does not settle every recipient rule. | Filter recipients using the current item and battle rules. A field inventory example cannot settle battle eligibility. |
| Equipment | The player may issue another command afterward. | Explicitly consumes no turn. | Return to the same member. Show the changed values and leave the action slot available. |
| Support or protection | Support contains Board/Exit, Run, Guard, Cover, Status, Message, Animation and Radio. Guard halves incoming damage according to the chart. | Foot orders include Run and Guard. The mounted chart includes Guard and Cover. Guard reduces damage. Cover protects a companion for that turn. | Do not carry the FC guard percentage into Returns without evidence. Show who is covering whom. |
| Changing seats | The FC chart permits Board/Exit when the encounter began aboard. It explicitly allows a further command afterward. | A mounted member can switch to personal commands using X, Y, L or R on the documented controller. Items generally require dismounting. The [buggy exception][nr10] concerns personal attacks. | Switching the visible panel and physically exiting are separate actions. The Returns cost of actually exiting or reboarding requires a replay. |
| Settings | Status, message speed, animation and music controls inside Support allow further input. | The field controls and [button assignments][rbase] differ. The two battle charts do not describe the same Support submenu. | Viewing information and changing presentation should not occupy a battle order in the proposal. |
| Escape | The attempt can fail and expose the party to enemy action. | Same stated risk. The [Returns smoke item][rbattle] exits an eligible encounter. The [FC item][fbattle] instead improves evasion. | Display the actual effect and distinguish an unavailable escape from a failed attempt. Keep the FC item effect in the first comparison. |

### Vehicle panel

[FC mounted command chart][nf7.data_b] and [Returns mounted command chart][nr6.data_b] both distinguish Main, Secondary, S-E, vehicle items and special ammunition. Main and S-E use limited supplies, while Secondary has unlimited uses. In FC the special command requires the main slot. The Returns chart specifies a cannon-type installation. Retain edition-specific eligibility.

The FC chart also disallows using a vehicle item on a different vehicle. A Returns [field cargo transfer][nr5] demonstrates an inventory operation. It does not prove that cross-vehicle item use is legal during combat.

## Proposed round interaction

```text
Encounter → inspect groups → choose available member
Command   → select item or target if needed → record the order
            ├─ Orders missing → choose the next available member
            └─ All ready      → resolve actions → update state
Outcome   → next round / victory / escape / defeat
```

1. **Encounter.** Keep enemy groups on the left and the party on the right. Show group label, name and count. Identify the acting member, current vehicle if any, HP, SP and relevant conditions.
2. **Orders.** Highlight a member who can act. Present the appropriate panel. Mark unavailable commands with a reason such as Empty, Incompatible, Wrecked or Cannot leave. Permit inspection without consuming a turn.
3. **Target.** Preview the affected group or eligible ally. For a group effect, mark the group once. For one affected member, tell the player that the effect is limited. Never use a cursor on one enemy to imply an unverified selection rule.
4. **Commit.** Back from a target returns to its command. Back from the next member restores the previous choice. Apply free equipment changes immediately and refresh dependent previews. Reserve limited uses while editing. Spend only when the selected action actually resolves in this proposal.
5. **Resolve.** The final legal choice starts resolution. Keep a compact summary of earlier orders visible before that final input. Use one result at a time with the affected row, the numeric change and a short text entry. Fast text and reduced motion must preserve important state changes.
6. **Recheck.** Re-evaluate actor, vehicle and target when their turn arrives. If an earlier action removed the target group, explicitly report a skipped order in the first trial. Do not silently spend a rare item or pick an unrelated group. This is a proposed rule pending comparison with the originals.
7. **Exit.** If combat continues, refresh availability before asking for new orders. If it ends, show the outcome, costs, remaining supplies, vehicle condition and any pending bounty. After control returns, preserve the encounter location and party state where appropriate.

### A mixed round to walk through

The numbers and party combination below are illustrative. The scene tests the FC menu behavior. They are independent of character growth tables.

```text
ENEMIES                              PARTY
▶ A  Crawlers × 3                    Hunter    Mosquito     HP 124   SP  0
  B  Flier   × 1                     Mechanic  On foot      HP  80
                                     Soldier   Buggy        HP 106   SP 42

HUNTER   Mosquito                    ORDER LIST
Main  2     Item                     Hunter      choosing group A
Secondary   Shell                    Mechanic    waiting
S-E   0     Support                  Soldier     waiting
             Back · Change command
```

- The Hunter highlights S-E at zero uses. Show why it is unavailable. Selecting Main and group A records one order. Its count remains two until resolution in this trial.
- The Mechanic changes equipment and immediately returns to his command panel. Select Guard. Back from the Soldier returns to the Mechanic. Back again permits the Hunter to change the target to B.
- The Soldier can inspect the vehicle orders. In the separate Returns trial, opening personal commands while riding the buggy may expose a personal attack. Opening the same panel in an ordinary vehicle must not grant that exception.
- If the Hunter acts and spends one use, the next panel reads one. If the vehicle becomes unusable first, show the interrupted action. A group that disappeared and an actor who cannot act need different messages.

## Outcomes that affect the next map

| State | Documented boundary | Proposed feedback |
| --- | --- | --- |
| HP and SP | Damage ordinarily reduces HP on foot and SP aboard. [FC][nf8] and [Returns][nr7] allow part damage after armor is gone and from certain special effects. | Zero SP means exposed. Keep a functioning vehicle usable. Keep zero HP, paralysis and a wrecked vehicle visually distinct. |
| Damage and mobility | Damaged and wrecked are different states. A wrecked component can block an action or travel. [Returns][nr6] also covers losing a driver and recovering an immobile vehicle. | Name the affected capability. If movement fails, show the vehicle’s position and available recovery choices. |
| Rental removed | In [Returns][nr8] a damaged rental can be recalled during combat and its rider dismounts automatically. | Announce the recall immediately. Remove the vehicle panel and re-evaluate any queued action. Confirm the original timing before adopting the proposed invalidation rule. |
| Victory | Experience advances characters. Vehicles do not level. Rewards include gold. The [FC office][nf6] separately handles wanted rewards. | Separate earned gold, any rental deduction, items and pending claims. Keep character growth distinct from vehicle condition. |
| Defeat | All members dead or paralyzed can end the encounter. [MM1][nf7] returns the Hunter to Minch and companions to meeting places. [Returns][nr6] leaves separated companions outside Minch’s house. Vehicles remain behind. | List each member and each parked vehicle separately. Mark the last known floor. Keep retrieval and revival as different tasks. |

## Narrow checks before approval

Compare one on-foot encounter with two groups, one mixed encounter at zero SP, and one defeat away from town. In each edition, record which character can still act after equipment or seat changes. Then test a disappearing group or rental once. Record the observed behavior before deciding whether to keep the proposed interruption and resource rules. No battle simulation or playthrough was performed for this document.

---

[Contents](README.md)

[nf7]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_07.html
[nr6]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_06.html
[fbase]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E5%9F%BA%E6%9C%AC%E6%83%85%E5%A0%B1
[nf7.ph_b]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_07/07_ph_b.gif
[nf7.ph_c]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_07/07_ph_c.gif
[nr1.ph_b]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_01/01_ph_b.gif
[nr6.ph_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_ph_a.gif
[nr5.ph_m]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_05/05_ph_m.gif
[nf6.data_c]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_06/06_data_c.gif
[nf7.data_a]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_07/07_data_a.gif
[nr6.data_a]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_data_a.gif
[nr10]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_10.html
[rbase]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E5%9F%BA%E6%9C%AC%E6%83%85%E5%A0%B1
[rbattle]: https://metalmaniax.com/index.php?MMR/DATA/%E4%BA%BA%E9%96%93/%E7%85%99%E5%B9%95%E8%8A%B1%E7%81%AB
[fbattle]: https://metalmaniax.com/index.php?MM1/DATA/%E4%BA%BA%E9%96%93/%E3%81%88%E3%82%93%E3%81%BE%E3%81%8F%E3%81%AF%E3%81%AA%E3%81%B3
[nf7.data_b]: https://www.nintendo.co.jp/wii/vc/vc_mmx/img/page_07/07_data_b.gif
[nr6.data_b]: https://www.nintendo.co.jp/wii/vc/vc_mmr/img/page_06/06_data_b.gif
[nr5]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_05.html
[nf8]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_08.html
[nr7]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_07.html
[nr8]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_08.html
[nf6]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_06.html
