const groups = {
  S: "Story", P: "Party", M: "Routes", V: "Vehicles", B: "Bounties", F: "Field systems"
};

// Observations describe released games. Proposals and checks are review questions.
const comparisons = [
  {
    id: "S01", title: "The first rescue", kind: "Changed",
    mm1: "At the south cave, survive the opening turn. Red Wolf arrives at the start of turn two and draws the guardian’s attention. The first vehicle follows the encounter.",
    mmr: "The rescue still depends on time. The route guide says to survive through turn two. The encounter guide allows two to three turns. The exact trigger needs a replay.",
    proposal: "Keep the short MM1 rescue. Use the sound of approaching tracks to hint that surviving is enough.",
    check: "Can a new player discover the defensive option without an instruction to wait or a damage target?",
    refs: ["fp", "ffirst", "rp", "rroute", "diff"]
  },
  {
    id: "S02", title: "The lost ring", kind: "Shared",
    mm1: "In Negi, searching the farm turns up a wedding ring. Bringing it to the farmer’s wife earns the ruby lens. The family’s predicament points to the field.",
    mmr: "The same exchange remains. The village guide describes a ring hidden in a random part of the potato field. It gives no basis for treating the quest as new.",
    proposal: "Keep a single exchange. Show soil that has already been turned and let the player remember the family through a short journal note.",
    check: "Can the player leave, come back and finish the favor without a permanent marker revealing the ring?",
    refs: ["fnegi", "rnegi"]
  },
  {
    id: "S03", title: "Recruiting out of order", kind: "Shared + variant",
    mm1: "Arriving with an owned vehicle triggers the Mechanic’s interest. At Audrey, the usual Soldier encounter requires at least 250 Hunter HP and a bar fight.",
    mmr: "The usual conditions persist. The Audrey guide also describes a late recruitment by conversation after a later bounty, without the fight or Wolf scene. It leaves the trigger unnamed.",
    proposal: "Check story order before showing a cameo. Preserve solo travel and let the player decline a companion without losing access to their vehicle.",
    check: "Replay early, late and absent recruitment in both editions before specifying the late branch. Treat the vehicle safeguard as a new design choice.",
    refs: ["nf1", "fmech", "rmech", "fa", "ra"]
  },
  {
    id: "S04", title: "Red Wolf’s legacy", kind: "Extended",
    mm1: "The waterfall hideout leads to the confrontation with Gomez and the handover of Wolf’s vehicle. An abnormal combat result in the guide still rejoins the same story.",
    mmr: "The handover remains. The guide records a Red Devil title for the surviving Hunter, then Mechanic or Soldier in that order if earlier candidates are dead.",
    proposal: "Keep the outcome. Add an optional record of who inherited the title and where the party first heard the rumor in Eden.",
    check: "Keep ownership, title holder and current driver separate. Can a player who skipped Eden understand the handover?",
    refs: ["fwolf", "rwolf", "rtitles", "feden", "reden"]
  },
  {
    id: "S05", title: "A witness to the disaster", kind: "Relocated",
    mm1: "The Earth Rescue Center holds research notes on floor 2 and a bloodstained diary on floor 3. The latter connects the computer mystery to the four terminals.",
    mmr: "The diary is in Devil’s Tower on floor 18. Research notes remain in the Center on floor 3. A witness’s conjecture and the technical account can now be found far apart.",
    proposal: "Place one optional eyewitness clue before the finale. Keep the technical explanation at the Center and mark the author’s uncertainty in the journal.",
    check: "Does skipping the tower still leave enough context at the Center? Avoid giving the same discovery twice or revealing Noah too early.",
    refs: ["fco", "fnote", "rnote", "rbook", "rtower"]
  },
  {
    id: "S06", title: "Noah and retirement", kind: "Shared",
    mm1: "Noah links the environmental crisis to the Great Destruction. Victory returns the player to the world. Retirement through the father at home ends the journey. Victory changes the credits and epilogue.",
    mmr: "The same separation survives. The home conversation can end the adventure at any time. Defeating Noah changes the later ending and leaves other pursuits open.",
    proposal: "Keep returning home a deliberate decision. Preview a personal travel record using only people met, places visited and events witnessed.",
    check: "Check early retirement, travel after victory and retirement after victory. No branch should require every bounty or a full party.",
    refs: ["ffaq", "fnoah", "nr4", "rfaq", "rnoah"]
  },
  {
    id: "P01", title: "Field repair limits", kind: "Changed",
    mm1: "A Mechanic with a kit can repair a damaged part. Other roles need Repair 50. A wrecked part still needs a shop, even for a Mechanic at Repair 99.",
    mmr: "The manual links Repair to success and kit wear. Guides put wrecked parts within the Mechanic’s reach at Repair 50. At that rank the other roles can only fix ordinary damage.",
    proposal: "Try the Mechanic’s expanded field repair. Show the damage grade, who can attempt it and the option to tow before a player spends a kit.",
    check: "Compare Repair 49 and 50 with a kit. Then try a trip without the Mechanic. A garage or a tow should still have value.",
    refs: ["nf8", "fbase", "fkit", "nr7", "rrepair", "rkit"]
  },
  {
    id: "P02", title: "Three kinds of expertise", kind: "Shared",
    mm1: "The Hunter generally leads in driving, the Mechanic in repair and the Soldier in personal combat. Combat, Driving and Repair are distinct from overall character level.",
    mmr: "The growth table tracks the same three ratings. At level 20 the Hunter has Driving 37, the Mechanic Repair 37 and the Soldier Combat 34. The table excludes repair coaching.",
    proposal: "Show the three ratings beside the next relevant action. Make the benefit visible when changing drivers or choosing someone to go on foot.",
    check: "Can a player infer the right specialist without confusing character level with Repair? Do not copy the sample values into a progression curve.",
    refs: ["nf1", "fbase", "nr1", "rparams"]
  },
  {
    id: "P03", title: "A seat for the Soldier", kind: "Extended",
    mm1: "The Soldier excels on foot. The original buggy does not offer the later option to use personal attacks from the driver’s seat.",
    mmr: "The buggy lets a rider use eligible personal attacks without dismounting. This especially suits the Soldier. The guide also records exposure to gas in the open vehicle.",
    proposal: "Try the exception on the buggy only, with a clear indication of which actions are available and what protection the rider gives up.",
    check: "Switch both the rider and the chassis. The option should follow the vehicle and eligible equipment, never become a universal Soldier command.",
    refs: ["fbase", "fbug", "nr10", "rbug", "ra"]
  },
  {
    id: "P04", title: "Titles and medals", kind: "Extended",
    mm1: "Adventure Data already records hunts and bounty outcomes. A record of what the party did is part of the original experience.",
    mmr: "The title table associates roles with level, events and medal counts. A living party member receives a medal for a bounty. A conversation in Eden can affect the Soldier’s title.",
    proposal: "Keep a history of earned titles and their causes. Let the player pick a display title without attaching a combat bonus.",
    check: "Compare an absent member, a fallen member and a living observer in a duel. A missed title should never block an ability.",
    refs: ["nf5", "fbase", "rtitles", "reden", "roasis"]
  },
  {
    id: "P05", title: "Active role abilities", kind: "Open question",
    mm1: "The reviewed commands and status descriptions document role strengths, equipment and actions. They do not establish a learnable active skill tree.",
    mmr: "The checked sources describe ratings, titles, BS downloads and fixed C-unit programs. None of these establishes a character skill tree. Its absence from the entire game has not been proved.",
    proposal: "Compare these original ideas with simple context hints. A Hunter matches tracks to known bounties, a Mechanic compares ways to bring a stranded vehicle home and a Soldier scouts the walk beyond a parking spot.",
    check: "Which decision does each action change? Reject a redundant shortcut or a skill that makes a companion mandatory for a story route.",
    refs: ["nf5", "nf7", "nr5", "nr6", "nr7", "rparams", "rtitles"]
  },
  {
    id: "M01", title: "The northern checkpoint", kind: "Extended",
    mm1: "The guard wants evidence that the Hunter can survive beyond the checkpoint. Bringing a vehicle earns passage.",
    mmr: "The vehicle is still the proof. The player receives ID card C and uses it at the terminal to open the gate. The extra step introduces a recurring interaction.",
    proposal: "Keep the vehicle test. Offer a contextual card action at the terminal after the conversation, with a visible response from the gate.",
    check: "Approach on foot and by vehicle. Can the player understand what is missing without inspecting every inventory item?",
    refs: ["fcave", "rcave", "rroute"]
  },
  {
    id: "M02", title: "The way back home", kind: "Changed",
    mm1: "A man blocks Riorado’s transfer room. Travel in from Negi and speak to him from inside to clear the way. Discovery opens the return route early.",
    mmr: "The home entrance is locked. The guide points to the Lock Hacker obtained at Port Slum. This delays a convenient connection after a defeat.",
    proposal: "Retain the MM1 shortcut. On the town map, distinguish a discovered station from one the party can actually enter.",
    check: "Compare an early defeat before and after opening the room. Keep the transfer network separate from vehicle travel.",
    refs: ["nf6", "fnegi", "diff", "rroute"]
  },
  {
    id: "M03", title: "The east–west subway", kind: "New route",
    mm1: "The usual surface trip runs from Freeza through the Corona building, Il Migra and the ferry toward Sol. The subway south of Eden leads to the radio tower.",
    mmr: "The north–south line retains the radio tower trip. A separate east–west line links the Freeza, Sol and Hell Gate regions. A buried train forces a stretch on foot before Sol.",
    proposal: "Study a risky optional crossing. Keep the surface trip rewarding, the parked vehicle traceable and the tower branch independent of the shortcut.",
    check: "Can a player reach Sol early, return for a vehicle and still play the ferry events? Reaching the gate area must not count as opening it.",
    refs: ["froute", "fmetro", "rmetro", "rline", "diff"]
  },
  {
    id: "M04", title: "The Hell Gate clue", kind: "Extended",
    mm1: "On the normal approach, defeating the guard on foot allows the party to open Hell Gate.",
    mmr: "The gate terminal also asks for a code. A clue west of the gate points to the floor 32 board in Devil’s Tower. A player who already knows the answer can enter it directly.",
    proposal: "Let a discovered clue enter a notebook with its place of origin. Keep manual entry available for a returning player.",
    check: "Resolve the puzzle with and without visiting the tower. If the tower is omitted, either relocate the clue or retain the MM1 opening.",
    refs: ["fhell", "rhell", "rfaq", "rtower"]
  },
  {
    id: "M05", title: "Entering the final complex", kind: "Changed",
    mm1: "The Earth Rescue Center allows vehicle entry through a cracked wall. Four terminal codes open the central room. Knowing them can shorten the climb.",
    mmr: "The party enters from the back on foot. Card R on floor 4 and four codes grant access to the controls for the front entrance and lift. Finding each code in person is optional.",
    proposal: "Compare the two entrances as pacing choices. Try the extra walking section as an optional way in while retaining the vehicle route.",
    check: "Trace the route with no recruited companions, then with remembered codes. Can the player reunite with a vehicle before descending?",
    refs: ["fco", "diff", "rco"]
  },
  {
    id: "V01", title: "Eight vehicle slots", kind: "Replaced",
    mm1: "The eight owned chassis include Panther in the coastal cave, Tiger for sale at Port Slum and K-Tiger at Ghost Base.",
    mmr: "Slots 5, 6 and 8 instead hold Tiger, Abrams and White Tiger. Compare acquisition sites as well as names. Rental vehicles are a separate pool.",
    proposal: "Keep the MM1 finds and purchase. Review the purpose of each replacement before adding anything to the collection.",
    check: "Does the Port Slum purchase still compete with exploring for a vehicle? Avoid counting a replacement as a ninth reward.",
    refs: ["nf11", "fv", "rv", "froute", "rroute", "ftank", "rtank", "fwhite", "rwhite"]
  },
  {
    id: "V02", title: "The workshop trade-off", kind: "Extended",
    mm1: "Engine upgrades raise capacity. Chassis changes affect storage, defense and slots, add weight and cannot be undone. A hundred armor tiles weigh one ton.",
    mmr: "More individual parts can be tuned. Armor still consumes the same weight budget. The player trades room for protection against the weight of modifications.",
    proposal: "Preview capacity, free weight, armor headroom and cost together. Keep a pending edit reversible until the final purchase.",
    check: "Can the player predict that an extra 0.50 t displaces up to 50 armor tiles at capacity? Check a full vehicle as well as an empty one.",
    refs: ["nf8", "nf9", "nr7", "rroute"]
  },
  {
    id: "V03", title: "C-unit programs", kind: "Extended",
    mm1: "The C-unit is essential to movement. The guide emphasizes weight and durability in choosing one.",
    mmr: "Units carry accuracy and evasion adjustments. Some also have built-in programs such as interception or support. A player can turn fitted programs on and off. The manual rules out adding or removing them independently.",
    proposal: "Give each compatible unit a readable list of effects and switches. Show the installed unit as the origin of each option.",
    check: "When the driver changes, do the programs stay with the unit? When the unit changes, do unavailable options disappear?",
    refs: ["nf8", "fbase", "nr5", "nr7", "rbase", "rv"]
  },
  {
    id: "V04", title: "Retrieving a vehicle", kind: "Extended",
    mm1: "After defeat, vehicles stay behind. A rental can help the player get back to them. Towing and the Dog System are useful once the party reaches a vehicle.",
    mmr: "BS recovery can call back a vehicle left in the field with its recovery program enabled. A separate automatic return setting handles chassis destruction in battle. Neither is a general dungeon recall.",
    proposal: "Start with last-known parking locations. Review remote recovery only after testing how often players return on foot or by rental.",
    check: "Compare an outdoor vehicle with recovery on, one with it off and one underground. Keep the automatic return case separate.",
    refs: ["nf7", "nf11", "fbase", "nr6", "rbs"]
  },
  {
    id: "V05", title: "Rental cargo", kind: "Extended",
    mm1: "Rentals take a share of battle earnings. They help recover the party’s own fleet. The comparison guide identifies carrying spare equipment as a later addition.",
    mmr: "A rental can carry spare equipment without fitting it. A damaged part sends the rental back. The guide warns that cargo can be lost on return.",
    proposal: "Make the rental’s cargo and earnings deduction visible. Try a transfer prompt before voluntary return, with a warning before loading valuables.",
    check: "What happens if no other vehicle has space, or if a sudden return occurs? Decide the loss rule separately from the prompt.",
    refs: ["nf6", "fbase", "nr5", "nr8", "rbase"]
  },
  {
    id: "B01", title: "Dr. Rafflesia", kind: "New bounty",
    mm1: "The original guide lists 11 wanted targets. Negi already has an optional family errand and the transfer-room discovery. The marsh has no listed Dr. Rafflesia bounty.",
    mmr: "The marsh near Negi holds an on-foot encounter. The guide suggests that a lone Hunter may want to come back with companions and better equipment.",
    proposal: "Try an early sighting that the player can mark for later. Keep the family errand and the road out of the village independent.",
    check: "Can a player discover the danger, withdraw and revisit without mistaking the hunt for a mandatory first quest?",
    refs: ["fguide", "fnegi", "rguide", "rdr"]
  },
  {
    id: "B02", title: "Beetora", kind: "New bounty",
    mm1: "The Freeza region already has a wanted target in town and a reason to search the coast. The original wanted list has no Beetora entry.",
    mmr: "The beach east of Freeza gains a roaming target. Other encounters make the search itself costly. The target’s headlights can reduce party effectiveness.",
    proposal: "Test a coastal detour with visible tracks. Give the player a way to judge how much farther to search before returning for supplies.",
    check: "Does the detour compete with a trip to the coastal cave without turning into repeated walking for an invisible trigger?",
    refs: ["fguide", "froute", "rguide", "rb"]
  },
  {
    id: "B03", title: "Brass Banshee", kind: "New bounty",
    mm1: "The Corona building is already part of the surface route. The original wanted list has no Brass Banshee entry.",
    mmr: "The target can appear inside the building on foot. After the collapse, it can appear on the road to Il Migra, where vehicles can join the fight.",
    proposal: "Test one persistent hunt across two world states. Update a discovered lead after the collapse instead of retiring the hunt.",
    check: "Can the player finish before or after the map changes, with only one reward? What if the player took the subway first?",
    refs: ["fguide", "froute", "rguide", "rban"]
  },
  {
    id: "B04", title: "Zeppelin", kind: "New bounty",
    mm1: "The guide lists the radio tower and the subway. It has no Devil’s Tower bounty corresponding to Zeppelin.",
    mmr: "Zeppelin roams Devil’s Tower and can escape. A fixed encounter at the terminals on floor 9 prevents it from fleeing. The diary and gate clue occupy other floors.",
    proposal: "Try a hunt with a discoverable meeting point. If the tower is excluded, review a new location before considering the hunt.",
    check: "Can following clues replace repeated random searches? Keep the story records accessible without completing the hunt.",
    refs: ["fguide", "fmetro", "rguide", "rze", "rtower"]
  },
  {
    id: "B05", title: "Rodriguez", kind: "New bounty",
    mm1: "The original wanted list has no Rodriguez duel. Players can already earn bounties and collect payment at a Hunter Office.",
    mmr: "At the deserted oasis the player can decline or choose one party member for an on-foot duel. The guide reports that living observers also receive a medal.",
    proposal: "Try an opt-in duel as a small test of role identity. Show who will take part before asking the player to commit.",
    check: "Test a solo Hunter, a party with the Soldier and a refusal. A challenge should never require recruiting a specific character.",
    refs: ["fguide", "nf6", "rguide", "roasis", "rtitles"]
  },
  {
    id: "F01", title: "The BS travel log", kind: "Extended",
    mm1: "Adventure Data tracks hunts, bounties and a gold alert. The BS controller is a separate map item found later at the radio tower.",
    mmr: "The Hunter starts with a BS controller. The program list has eight base functions and six additions. Town services, vehicle locations, items and bounty records sit alongside new downloads.",
    proposal: "Try an early notebook of visited places, parked vehicles and unclaimed rewards. Preserve the radio tower as a place to earn a later function.",
    check: "Will blank regions stay mysterious? Can the player distinguish an undiscovered town from one visited before the notebook upgrade?",
    refs: ["nf5", "fbase", "fbs", "nr5", "rbsitem", "rbs", "rhome"]
  },
  {
    id: "F02", title: "Regrouping after defeat", kind: "Changed",
    mm1: "The Hunter returns to Dr. Minch. Each companion is left at their original meeting place and must be collected and revived. Vehicles stay where they were left.",
    mmr: "The companions still leave the party but are now outside Dr. Minch’s house in Riorado. Vehicles still remain at the defeat site under the usual rules.",
    proposal: "Try meeting the party in one place. Keep revival separate from collecting a vehicle and reveal its last known location.",
    check: "Can the player reassemble the team without a long walk yet still make a meaningful choice between a rental, travel on foot and a tow?",
    refs: ["nf7", "nr6", "rbs"]
  },
  {
    id: "F03", title: "Boarding and shortcuts", kind: "Extended",
    mm1: "The original menu already supports one rider or the whole party. A vehicle carries one person. Comparing vehicle data is also possible.",
    mmr: "The main menu exposes group boarding. Individual boarding remains available. Terrain can prevent the action. The guide describes extra button assignments.",
    proposal: "Give the group action a keyboard shortcut and a touch target. Keep individual control next to each rider. Explain blocked terrain at the point of use.",
    check: "Try mixed riders, a towed vehicle and a companion on impassable ground. Preview who will actually change seats.",
    refs: ["nf5", "nr4", "nr5", "rbase"]
  },
  {
    id: "F04", title: "Escape or evasion", kind: "Changed",
    mm1: "The smoke firework increases the user’s evasion during battle. It can help a character remain in a fight.",
    mmr: "The similarly named consumable instead ends an eligible encounter through escape. Some encounters prohibit escape. No universal escape probability is assumed here.",
    proposal: "Keep the MM1 effect until battle pacing has been measured. Test a preview that distinguishes staying in combat from leaving it.",
    check: "Compare an ordinary encounter with a scripted one. Can a player predict whether the item protects one person or ends the encounter?",
    refs: ["fbattle", "rbattle", "diff", "rbase"]
  }
];
