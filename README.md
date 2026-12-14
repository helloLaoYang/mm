# Metal Max · MM1 and Returns

A comparison of the 1991 Famicom original (MM1) and its 1995 Super Famicom remake (MMR). The design starts from **MM1**. It considers MMR changes individually before any new story, map or character rules are adopted. The research and review interface remain separate from the [playable road story](game/README.md). The repository contains no ROMs or extracted assets.

**Story spoilers follow.** All 30 topics start open. No proposed change has been approved.

The [community story notes](community-stories.md) trace eight debates across player comments, guides, fan fiction and a mod. Start with the Soldier's late arrival and what Nina can learn from the red vehicle.

## Review game content

The [game content review](docs/game-content/README.md) compares routes, art direction, character menus and turn-based combat. Each chapter separates documented behavior from proposals and links to the supporting manual figures or route guides.

The [field atlas](docs/art-atlas/README.md) pairs [64 static sprite frames](docs/art-atlas/index.html) with a [world survey](docs/art-atlas/world.html). Compare the three party members in four directions, inspect the FC vehicle lineup or switch between the two map legends. Open the HTML files locally for interactive review.

## Read the story

[Coming Back Empty?](books/README.md) is an unofficial English retelling in eleven chapters, with five shorter variations and a separate ending. The [continuity notes](books/continuity.md) distinguish the two games, community readings and new fiction.

## Review a change

Open [index.html](index.html) from a local checkout. Keep the four companion files beside it. The page uses plain HTML, CSS and JavaScript with no build step or network dependency. Following a source link opens an external Japanese page.

1. Start at **P01**. Compare the same damaged or wrecked part with different party members at Repair 49 and 50. **P02** shows why character level and repair rating matter separately.
2. Select a category or search by ID, subject or personal note. A fragment such as `index.html#S05` opens a specific topic. Expand the sources under each comparison for the supporting pages.
3. Record a note and choose **Keep MM1**, **Test proposal** or **Defer**. Choose **Open** to clear the choice. Testing a proposal means it merits a prototype. Final inclusion needs a separate decision.
4. Use **Export review** to download the whole list as Markdown, including the notes and source links for reviewed or annotated topics. Choices are local to the browser. Local-file storage can vary by browser and file path. Export before moving the file or ending a private session.

The [comparisons](comparisons.js) separate the two editions, design proposal and review question. The [source index](sources.js) records the actual URLs. The interface starts with the repair example because it has a clear boundary and changes the cost of exploration.

## What stays recognizable

The player sets out to become a hunter in a world recovering from the Great Destruction. Acquiring transport opens routes, meeting companions changes what the party can do and rumors lead to optional events. [Nintendo’s MM1 overview][fc] explicitly leaves the timing of vehicles and companions to the player. [The MMR overview][sfc] keeps that freedom.

| Topic | What the comparison changes |
| --- | --- |
| S01 · First rescue | Both editions introduce Red Wolf in the south cave. The original guide puts his arrival at the start of turn two. The MMR guides describe a longer wait. Verify the precise turn before scripting it. |
| S02 · Ring | Both editions exchange a wedding ring found in the field at Negi for a ruby lens. A second quest would duplicate the same favor. |
| S03 · Party | In the usual route a vehicle attracts the Mechanic and 250 Hunter HP opens the Soldier event in Audrey. MMR also documents a later, shorter recruitment. The exact trigger and MM1 behavior in that order need a replay. |
| S04 · Red Wolf | The waterfall encounter with Gomez and the vehicle handover survive. MMR can award a title according to who is alive. A title change gives no evidence for an alternate ending to Wolf’s story. |
| S05 · Evidence | MM1 places the research notes and bloodstained diary on floors 2 and 3 of the Earth Rescue Center. MMR puts the diary on floor 18 of Devil’s Tower and the research notes on floor 3 of the Center. The player can encounter a witness’s account earlier. |
| S06 · Ending | Both games let the player continue after Noah. Returning to the father and retiring ends the journey. Victory changes the ending. A quest tracker that forces retirement after Noah would erase this choice. |

Compare the [MM1 diary][fd] and [MMR diary][rd], the [MM1 hideout][fw] and [MMR hideout][rw], and the [MM1][fe] and [MMR][re] ending FAQs.

## What “skill” means here

| Layer | Finding | Design implication |
| --- | --- | --- |
| P01 · Repair | [MM1][fcpart] requires a shop for a wrecked part. [MMR][rpart] allows field attempts. The [repair kit][kit] and [mechanic kit][mkit] guides restrict wrecked parts to the Mechanic at Repair 50 or more. | Show eligibility before spending a kit. Success probability and wear still require measurement. |
| P02 · Expertise | Both games distinguish combat, driving and repair. In one [MMR growth table][stats] without coaching, the Mechanic reaches Repair 48 at level 25 and 50 at level 26. | Display the relevant rating at the point of choice. Character level alone is a poor label for an unlock. |
| P03 · Buggy | [MMR’s vehicle tips][buggy] describe an exception that lets the Soldier use personal combat proficiency from the buggy. | Test whether a seat choice gives the Soldier a meaningful role during travel. Keep the exception tied to the vehicle. |
| P04 · Recognition | MMR [titles and medals][titles] reflect events, levels and bounty participation. | Show why a title changed. The cited table does not establish combat bonuses. |
| V03 and F01 · Programs | A [C-unit][rpart] has fixed, switchable programs. The [BS controller][bs] has eight base functions and six additions. | Identify whether a capability belongs to the vehicle or the party’s device. |

### P05 · An open design question

The command lists and growth data reviewed here do not establish a learnable active skill tree in MMR. The three ideas below are **original alternatives** for a later comparison. Each should compete against simply presenting existing information better.

| Role | Possible action | Decision to test |
| --- | --- | --- |
| Hunter | Compare a discovered track with a bounty already seen at an office. | Follow a clue or continue the trip without revealing the target’s exact location. |
| Mechanic | Estimate the party’s travel options with a damaged vehicle. | Spend a scarce kit now, use a tow or head back to town. |
| Soldier | Scout a visible stretch of terrain beyond a parking point. | Choose a walking party and supplies before leaving the vehicle. |

If a clear interface already answers the question, there is little value in a separate command. Check that a solo player can still complete the journey.

## Routes, vehicles and field play

| Topics | MM1 baseline | MMR change and consequence |
| --- | --- | --- |
| M01–M02 · Early travel | The guard recognizes a vehicle. Coming back from Negi opens the home transfer room. | A card and terminal add a step at the guard post. The home transfer room needs the Lock Hacker, delaying the convenient return trip. |
| M03 · Subway | The [surface journey][route] visits Corona, Il Migra and the ferry. The subway near Eden leads to the radio tower. | A separate [east–west line][line] connects the Freeza, Sol and Hell Gate regions. A stretch on foot separates the party from its vehicle. Decide what happens to skipped events before adding the shortcut. |
| M04–M05 · Late gates | The guard and the Center’s cracked wall are distinct obstacles. Four terminal codes unlock the central room. | A tower clue supplies the Hell Gate code. The [Center][center] opens with a walking section and requires card R alongside the four codes. A player who remembers a code can still enter it. |
| V01–V02 · Collection | Eight owned vehicles compete for upgrades. More weight leaves less room for armor. | Three chassis slots change. Compare slots 5, 6 and 8 in the [original table][fv] and [remake table][rv]. More parts can be tuned. A 0.50 t change still costs up to 50 armor tiles at capacity. |
| V04–V05 · Recovery | A rental helps reach a stranded vehicle and takes a cut of battle income. | The BS controller and compatible C-unit allow conditional field recovery. Rentals can carry spare equipment with a risk of losing it on return. |
| F02 · Defeat | [Companions return to their meeting places][fb]. Vehicles stay behind. | [Companions gather outside Dr. Minch’s house][rb]. A shorter walk to companions can coexist with a difficult trip back to the fleet. |
| F03–F04 · Controls and combat | [MM1 already offers group boarding][cmd]. The smoke firework raises evasion. | [MMR exposes more shortcuts][buttons]. The same item now helps leave eligible encounters, changing its tactical purpose. |

### B01–B05 · Five additional bounties

Comparing the wanted sections of the [MM1][flist] and [MMR][rlist] guides gives **11 and 16** entries respectively. This count excludes other bosses and treats spelling changes as the same target. Each addition has a distinct reason to consider it.

| ID | MMR encounter | Question for an MM1-based map |
| --- | --- | --- |
| B01 | [Dr. Rafflesia][dr] in the Negi marsh | Can a player spot a difficult on-foot challenge early and choose to come back? |
| B02 | [Beetora][beet] on the beach east of Freeza | Does a detour create a worthwhile supply decision? |
| B03 | [Brass Banshee][brass] inside Corona and later on the road | Can one hunt survive a permanent map change without paying twice? |
| B04 | [Zeppelin][zep] in Devil’s Tower | Can clue gathering lead to a reliable encounter on floor 9? Where would it go without the tower? |
| B05 | [Rodriguez][duel] at the oasis | Does choosing one party member for an optional duel make their different strengths useful? |

## Suggested order for a decision

1. **First compare P01, P03, F01 and F02.** Each illustrates a visible choice while preserving the main route. Start with one recovery trip. Change just one factor at a time and check whether gathering the party, finding the vehicle and getting it home remain distinct decisions.
2. **Review S05, M03, M04 and B04 together.** The tower contains the diary, the gate clue and a bounty. Keeping the clue while removing the tower needs a new discoverable location. Keeping only the diary does not require the subway shortcut.
3. **Review the cost of travel before V04.** A better Mechanic, centralized companions and remote recovery all reduce the cost of defeat. Enabling all three at once could erase the reason to rent or tow a vehicle.
4. **Leave active skills, alternate story outcomes and final balance open.** After the content review, a small frontend prototype could use a redrawn route with a clear parking point, keyboard and touch actions, and visible party and vehicle states. The comparison interface implements no game progression.

## Evidence limits

This study covers the Japanese FC and SFC releases described in Nintendo’s Virtual Console manuals. The manuals are the primary source for commands, defeat behavior and vehicle systems. METAL MAniaX is a community reference for routes, event conditions and tables. The interface names the source for each claim pair. English names are working labels. A translation patch can use other names or change behavior.

No playthrough, ROM trace or comparison of patch-specific game code was used to establish these rules. The most useful follow-up checks are the rescue turn, delayed Soldier recruitment and repair eligibility around 49–50. No exact repair or encounter probability is assumed.

[fc]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_01.html
[sfc]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_01.html
[fd]: https://metalmaniax.com/index.php?MM1/DATA/%E4%BA%BA%E9%96%93/%E3%81%A1%E3%81%9E%E3%82%81%E3%81%AE%E3%81%A6%E3%81%A1%E3%82%87%E3%81%86
[rd]: https://metalmaniax.com/index.php?MMR/DATA/%E4%BA%BA%E9%96%93/%E8%A1%80%E6%9F%93%E3%82%81%E3%81%AE%E6%89%8B%E5%B8%B3
[fw]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E6%BB%9D%E3%81%A4%E3%81%BC%E3%81%AE%E3%82%A2%E3%82%B8%E3%83%88
[rw]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E6%BB%9D%E3%81%A4%E3%81%BC%E3%81%AE%E3%82%A2%E3%82%B8%E3%83%88
[fe]: https://metalmaniax.com/index.php?MM1/FAQ
[re]: https://metalmaniax.com/index.php?MMR/FAQ
[fcpart]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_08.html
[rpart]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_07.html
[kit]: https://metalmaniax.com/index.php?MMR/DATA/%E4%BA%BA%E9%96%93/%E4%BF%AE%E7%90%86%E3%82%AD%E3%83%83%E3%83%88
[mkit]: https://metalmaniax.com/index.php?MMR/DATA/%E4%BA%BA%E9%96%93/%E3%83%A1%E3%82%AB%E3%83%8B%E3%83%83%E3%82%AF%E3%82%AD%E3%83%83%E3%83%88
[stats]: https://metalmaniax.com/index.php?MMR/DATA/%E5%90%84%E3%82%AD%E3%83%A3%E3%83%A9%E3%83%91%E3%83%A9%E3%83%A1%E3%83%BC%E3%82%BF
[buggy]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_10.html
[titles]: https://metalmaniax.com/index.php?MMR/DATA/%E7%A7%B0%E5%8F%B7%E4%B8%80%E8%A6%A7
[bs]: https://metalmaniax.com/index.php?MMR/DATA/BS%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9%E3%81%AE%E3%83%97%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%A0
[route]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%83%AB%E3%83%BC%E3%83%88
[line]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E6%9D%B1%E8%A5%BF%E7%B7%9A+%E5%9C%B0%E4%B8%8B%E9%89%84%E8%B7%A1
[center]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E5%9C%B0%E7%90%83%E6%95%91%E6%B8%88%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC
[fv]: https://metalmaniax.com/index.php?MM1/DATA/%E6%88%A6%E8%BB%8A
[rv]: https://metalmaniax.com/index.php?MMR/DATA/%E6%88%A6%E8%BB%8A
[fb]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_07.html
[rb]: https://www.nintendo.co.jp/wii/vc/vc_mmr/vc_mmr_06.html
[cmd]: https://www.nintendo.co.jp/wii/vc/vc_mmx/vc_mmx_05.html
[buttons]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E5%9F%BA%E6%9C%AC%E6%83%85%E5%A0%B1
[flist]: https://metalmaniax.com/index.php?MM1/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89
[rlist]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89
[dr]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/Dr.%E3%83%A9%E3%83%95%E3%83%AC%E3%82%B7%E3%82%A2
[beet]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%93%E3%83%BC%E3%83%88%E3%83%A9
[brass]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%96%E3%83%A9%E3%82%B9%E3%83%90%E3%83%B3%E3%82%B7%E3%83%BC
[zep]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%84%E3%82%A7%E3%83%83%E3%83%9A%E3%83%AA%E3%83%B3
[duel]: https://metalmaniax.com/index.php?MMR/%E6%94%BB%E7%95%A5/%E6%94%BB%E7%95%A5%E3%82%AC%E3%82%A4%E3%83%89/%E3%83%AD%E3%83%89%E3%83%AA%E3%82%B2%E3%82%B9
