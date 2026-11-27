const games = [
  {
    id: "waw",
    label: "World at War",
    shortLabel: "WAW",
    maps: [
      { name: "Nacht der Untoten", status: "no-quest" },
      { name: "Verrückt", status: "no-quest" },
      { name: "Shi No Numa", status: "no-quest" },
      { name: "Der Riese", status: "no-quest", note: "Has the Fly Trap side Easter Egg, but no multi-step main quest." },
    ],
  },
  {
    id: "bo1",
    label: "Black Ops",
    shortLabel: "BO1",
    maps: [
      { name: "Kino der Toten", status: "no-quest" },
      { name: "Five", status: "pending", questId: "five-song" },
      { name: "Ascension", status: "pending", questId: "ascension" },
      { name: "Call of the Dead", status: "pending", questId: "call-of-the-dead" },
      { name: "Shangri-La", status: "pending", questId: "shangri-la" },
      { name: "Moon", status: "pending", questId: "moon" },
    ],
  },
  {
    id: "bo2",
    label: "Black Ops II",
    shortLabel: "BO2",
    maps: [
      { name: "TranZit", status: "pending", questId: "tranzit" },
      { name: "Nuketown Zombies", status: "no-quest" },
      { name: "Die Rise", status: "pending", questId: "die-rise" },
      { name: "Mob of the Dead", status: "pending", questId: "mob-of-the-dead" },
      { name: "Buried", status: "pending", questId: "buried" },
      { name: "Origins", status: "pending", questId: "origins" },
    ],
  },
  {
    id: "bo3",
    label: "Black Ops III",
    shortLabel: "BO3",
    maps: [
      { name: "Shadows of Evil", status: "pending", questId: "shadows-of-evil" },
      { name: "The Giant", status: "pending", questId: "the-giant" },
      { name: "Der Eisendrache", status: "pending", questId: "der-eisendrache" },
      { name: "Zetsubou No Shima", status: "pending", questId: "zetsubou-no-shima" },
      { name: "Gorod Krovi", status: "pending" },
      { name: "Revelations", status: "pending" },
      { name: "Nacht der Untoten (Chronicles)", status: "no-quest" },
      { name: "Verrückt (Chronicles)", status: "no-quest" },
      { name: "Shi No Numa (Chronicles)", status: "no-quest" },
      { name: "Kino der Toten (Chronicles)", status: "no-quest" },
      { name: "Ascension (Chronicles)", status: "pending", questId: "ascension" },
      { name: "Shangri-La (Chronicles)", status: "pending", questId: "shangri-la" },
      { name: "Moon (Chronicles)", status: "pending", questId: "moon" },
      { name: "Origins (Chronicles)", status: "pending", questId: "origins" },
    ],
  },
  {
    id: "bo4",
    label: "Black Ops 4",
    shortLabel: "BO4",
    maps: [
      { name: "Voyage of Despair", status: "pending" },
      { name: "IX", status: "pending" },
      { name: "Blood of the Dead", status: "pending" },
      { name: "Classified", status: "pending" },
      { name: "Dead of the Night", status: "pending" },
      { name: "Ancient Evil", status: "pending" },
      { name: "Alpha Omega", status: "pending" },
      { name: "Tag der Toten", status: "pending" },
    ],
  },
  {
    id: "wwii",
    label: "WWII",
    shortLabel: "WWII",
    maps: [
      { name: "The Final Reich", status: "pending" },
      { name: "The Darkest Shore", status: "pending" },
      { name: "The Shadowed Throne", status: "pending" },
      { name: "The Tortured Path: Into the Storm", status: "pending" },
      { name: "The Tortured Path: Across the Depths", status: "pending" },
      { name: "The Tortured Path: Beneath the Ice", status: "pending" },
      { name: "The Frozen Dawn", status: "pending" },
    ],
  },
  {
    id: "aw",
    label: "Advanced Warfare",
    shortLabel: "AW",
    maps: [
      { name: "Outbreak", status: "pending" },
      { name: "Infection", status: "pending" },
      { name: "Carrier", status: "pending" },
      { name: "Descent", status: "pending" },
    ],
  },
  {
    id: "iw",
    label: "Infinite Warfare",
    shortLabel: "IW",
    maps: [
      { name: "Zombies in Spaceland", status: "pending" },
      { name: "Rave in the Redwoods", status: "pending" },
      { name: "Shaolin Shuffle", status: "pending" },
      { name: "Attack of the Radioactive Thing!", status: "pending" },
      { name: "The Beast from Beyond", status: "pending" },
    ],
  },
  {
    id: "cold-war",
    label: "Black Ops Cold War",
    shortLabel: "CW",
    maps: [
      { name: "Die Maschine", status: "pending" },
      { name: "Firebase Z", status: "pending" },
      { name: "Outbreak", status: "pending" },
      { name: "Mauer der Toten", status: "pending" },
      { name: "Forsaken", status: "pending" },
    ],
  },
];

const statusLabels = {
  ready: "WALKTHROUGH AVAILABLE",
  pending: "WALKTHROUGH PENDING",
  "no-quest": "NO MAIN QUEST",
};

const walkthroughs = {
  "five-song": {
    title: "Won't Back Down (musical Easter Egg)",
    source: "https://callofduty.fandom.com/wiki/%22Five%22",
    sourceName: "Call of Duty Wiki: Five",
    prerequisites: ["No special weapon or player count is required."],
    steps: [
      {
        title: "Find the ringing red phones",
        detail:
          "Locate the three red telephones: one in the starting Boardroom beside Quick Revive, one on a desk in the room with the power switch, and one in the Panic Room on a table beside a barrier.",
      },
      {
        title: "Interact with each phone",
        detail:
          "Hold Use on each red phone until it stops ringing. The phones can be activated in any order. If a phone is not ringing yet, keep playing and check it again after a later round.",
      },
      {
        title: "Confirm the song",
        detail:
          "After the third phone is activated, the map's musical Easter Egg, “Won't Back Down,” begins. No further quest steps are required.",
      },
    ],
    versionNote: "This is a musical Easter Egg; Five has no multi-step main quest.",
  },
  "the-giant": {
    title: "Fly Trap / Paradoxical Prologue",
    source: "https://callofduty.fandom.com/wiki/Fly_Trap",
    sourceName: "Call of Duty Wiki: Fly Trap",
    prerequisites: [
      "Turn on the power and link all three teleporters to unlock Pack-a-Punch.",
      "Pack-a-Punch a weapon. (Some GobbleGums can bypass the upgrade requirement.)",
    ],
    steps: [
      {
        title: "Activate the hidden panel",
        detail:
          "With a Pack-a-Punched weapon, go to the alley near the mainframe and Animal Testing Lab. Shoot the small panel to start the Fly Trap; Maxis speaks and three objects appear around the map.",
      },
      {
        title: "Shoot the cymbal monkey",
        detail: "Find the Cymbal Monkey inside the incinerator beneath Teleporter A and shoot it.",
      },
      {
        title: "Shoot the balcony teddy bear",
        detail:
          "From the power-switch area, look toward the balconies and shoot the teddy bear sitting on the tallest balcony.",
      },
      {
        title: "Shoot the teddy bear by Teleporter B",
        detail:
          "Go to Teleporter B and shoot the teddy bear in the water container beside it, on the left as you enter the room.",
      },
      {
        title: "Collect the reward",
        detail:
          "After all three objects are hit, go to the furnace in the Automobile Garage and pick up the Annihilator. This completes the quest.",
      },
    ],
    versionNote:
      "The Giant's Fly Trap is its main quest. Der Riese has an earlier version of the Fly Trap with different object locations.",
  },
  "call-of-the-dead": {
    title: "Ensemble Cast",
    source: "https://callofduty.fandom.com/wiki/Ensemble_Cast",
    sourceName: "Call of Duty Wiki: Ensemble Cast",
    prerequisites: [
      "Four players are required for Ensemble Cast; the separate Stand-in variant is the solo alternative.",
      "Turn on the power and obtain a V-R11 for the Golden Rod step.",
      "Bring explosives for the four generators. Leave a crawler when a step needs room to explore.",
    ],
    steps: [
      {
        title: "Open the trapped crew's door and install the fuse",
        detail:
          "Turn on the power, then knife the locked door in the room below PhD Flopper. Find the fuse in the room above: it can be beside a locker, behind the batteries by the Element 115 meteor, or on the table next to PhD. Pick it up and place it in the fuse box beside the door.",
      },
      {
        title: "Destroy the four red generators",
        detail:
          "Use explosives to destroy the four glowing red-orb generators: across from the trapped crew's door; outside the left window of the Stamin-Up building; over the left railing of the ship near Double Tap; and between the second ship and spawn, on the right between two ice shelves. When all four are dark, knife the crew's door again.",
      },
      {
        title: "Catch the vodka bottle",
        detail:
          "Find the bottle frozen to a railing at one of these locations: above the stairs to PhD Flopper, above the AK-74u stairs, by the M16 on the ship, or on the ledge between the ships near the MP40. One player stands below it; another knifes it loose so the first can catch it. Place it in the transfer tube opposite the fuse box, then knife the door.",
      },
      {
        title: "Activate the Morse-code radios in order",
        detail:
          "Use the four radios in this sequence: under the power room on a cabinet; by Stamin-Up on a barrel; in the train cart near the Semtex purchase on the second ship; and under the stairs to the crew's door on a cabinet. The radios can be activated across multiple rounds. If they were pressed out of order earlier, repeat the sequence until the Morse-code confirmation and yellow glow appear near Mule Kick.",
      },
      {
        title: "Set the controls to surface the submarine",
        detail:
          "In the power room, rotate the steering wheel until its brown handle points to five o'clock. Pull the first lever once and the third lever three times (counting left to right). A foghorn sounds and the submarine surfaces off the left side of the ship with Juggernog.",
      },
      {
        title: "Match the lighthouse foghorn pattern",
        detail:
          "Wait until fog is active. Hold Use on the lighthouse foghorns in this order: at the lighthouse base by the water; after the slide to Speed Cola, around the right-hand water corner; at the lighthouse base on the left beside the building; then after the slide, behind the large central rock. The submarine's green beam confirms the sequence.",
      },
      {
        title: "Set the lighthouse dials to 2746",
        detail:
          "Set the four dials from top to bottom to 2, 7, 4, 6 (yellow, orange, blue, purple). Because turning one dial also shifts others, solve them in this order: set purple to 6; turn orange until blue is 4; turn yellow until orange is 7; set yellow to 2 while counting turns; turn purple by that same count; then set blue to 4. The submarine's green light should shine into the lighthouse.",
      },
      {
        title: "Use the V-R11 to produce the Golden Rod",
        detail:
          "Shoot a zombie with the V-R11 near the lighthouse. The transformed zombie will run into the green beam and rise inside the lighthouse. Kill it while it is in the beam; when it stops moving, the Golden Rod appears at the lighthouse base. Pick it up and place it in the transfer tube by the door.",
      },
      {
        title: "Repair the fuse box",
        detail:
          "After Richtofen's dialogue, knife the fuse box beside the door. The quest completes when the crew acknowledges the repair.",
      },
    ],
    versionNote:
      "Ensemble Cast is the four-player version. The Stand-in solo variant uses a different final objective and is not covered by this walkthrough.",
  },
  moon: {
    title: "Richtofen's Grand Scheme",
    source: "https://callofduty.fandom.com/wiki/Richtofen%27s_Grand_Scheme",
    sourceName: "Call of Duty Wiki: Richtofen's Grand Scheme",
    prerequisites: [
      "Turn on the power and obtain the Hacker, Wave Gun, Quantum Entanglement Device (QED), and Gersh Device from the Mystery Box.",
      "Keep a crawler alive for the timed hacking/search steps.",
      "In the original Black Ops, the full ending requires online co-op; the lobby also needs prior Call of the Dead and Shangri-La quest completion. Chronicles has different player/prerequisite rules.",
    ],
    steps: [
      {
        title: "Open the Vril Sphere slot: complete the color sequence",
        detail:
          "Outside the Receiving Bay, at the end of Tunnel 6, activate the four color terminals. From left to right they are red, green, blue, and yellow. Watch the sequence and press the matching terminals in order; each successful round adds a color, up to five.",
      },
      {
        title: "Hack the four lit laboratory panels",
        detail:
          "Go to the second floor of the Laboratory and hack one of the four dim red switches beside the stairs for 500 points. Within 60 seconds, find and hack the four panels glowing green across all three lab floors. Return to the red switches and press all four quickly. The center of the Vril Interface will open.",
      },
      {
        title: "Recover and guide the Vril Sphere",
        detail:
          "Let Excavator Pi breach Tunnel 6, then use the Hacker on its control terminal in the Receiving Bay to stop it. Pick up the sphere in the breached tunnel. Knife or shoot it along its path, opening doors as needed; use the Wave Gun at the Receiving Bay dish to knock it down toward Tunnel 11. If it lodges in the ceiling, use an explosive to dislodge it, then guide it into the opened slot at the Moon Pyramid Device.",
      },
      {
        title: "Open the pyramid and complete Cryogenic Slumber Party",
        detail:
          "When the glass soul canister rises beside the pyramid, kill 25 zombies close to it so their souls fill it. A sound confirms it is full. Activate the switch on the right wall; the pyramid opens and reveals Samantha.",
      },
      {
        title: "Assemble and charge the Vril Device",
        detail:
          "Return to Area 51 and knock the hexagonal plates from the structure beside the teleporter with a grenade. Throw a Gersh Device so the plates are pulled onto the teleporter and carried back. In the Receiving Bay, throw a QED at the plates until they stand in the brackets beside the computer. Find the curved silver wire (usually in the Laboratory), then connect the wire and Vril Device to the plate assembly. As Richtofen, use the computer until the voice recording finishes and the device glows.",
      },
      {
        title: "Switch Richtofen and Samantha's souls",
        detail:
          "At the opened pyramid, fill each of the four raised glass tubes by killing 25 zombies close to that tube. Red soul streams show progress. After all four are full, place the charged Vril Device in the slot in front of the pyramid.",
      },
      {
        title: "Complete Maxis's three color sequences",
        detail:
          "After the souls switch, return to the four color terminals and complete the sequence three times: the game shows three colors, then four, then five. Each completed sequence raises one of the three rockets.",
      },
      {
        title: "Move the sphere to the Simon Says machine",
        detail:
          "Throw a QED directly at the Vril Interface symbol on the pyramid in the power room. When the sphere launches to the Simon Says area, throw a Gersh Device beside it to teleport it and confirm the step.",
      },
      {
        title: "Finish the quest",
        detail:
          "Once the sphere is in place and all three color sequences are complete, wait for Maxis's confirmation and the countdown. The rockets launch and the ending sequence confirms completion.",
      },
    ],
    versionNote:
      "Cryogenic Slumber Party is the first half; the remaining steps complete the full quest. Black Ops and Black Ops III differ in solo/co-op requirements and some items. Check the linked reference for your edition's lobby requirements.",
  },
  origins: {
    title: "Little Lost Girl",
    source: "https://callofduty.fandom.com/wiki/Little_Lost_Girl",
    sourceName: "Call of Duty Wiki: Little Lost Girl",
    prerequisites: [
      "The quest is unavailable on Easy in Black Ops II.",
      "Build and upgrade all four elemental staffs: Fire, Ice, Lightning, and Wind.",
      "Build the Maxis Drone and obtain G-Strike grenades and the One Inch Punch.",
      "Activate every generator at the same time at least once after building the staffs.",
    ],
    steps: [
      {
        title: "Secure the keys: upgrade all four staffs",
        detail:
          "Build and upgrade the Fire, Ice, Lightning, and Wind staffs. Before moving on, make sure every 115 Generator has been active at the same time at least once after the staffs were built; otherwise the next quest stage will not trigger.",
      },
      {
        title: "Place the upgraded staffs on their pedestals",
        detail:
          "Use the four new pedestals: place Ice in Freya (the robot that walks by the Church), Wind in Odin (the central robot), Lightning in Thor (the robot that crosses Generators 2 and 3), and Fire on the pedestal in the Excavation Site staff room. Wait for Samantha's confirmation and for the staffs to return to the staff room.",
      },
      {
        title: "Break the seal with a G-Strike",
        detail:
          "Have a player enter the robot with the lit foot and press the new red button inside. At the same time, another player throws a G-Strike onto the circular cracked-stone seal beyond Generator 5. The robot's artillery strike should break it. In solo, press the robot button and immediately run to the seal to throw the G-Strike before the timing window closes.",
      },
      {
        title: "Send the Maxis Drone into the pit",
        detail:
          "Deploy the Maxis Drone over the broken seal. Ten Panzer Soldats will emerge; defeat all of them before proceeding.",
      },
      {
        title: "Recover the upgraded Maxis Drone",
        detail:
          "Use Zombie Blood to spot the glowing plane overhead and shoot it down. While Zombie Blood is active, find and kill its pilot zombie as it circles the Excavation Site. Pick up the upgraded Maxis Drone it drops.",
      },
      {
        title: "Earn and upgrade the Iron Fist",
        detail:
          "Each player obtains the One Inch Punch from the Rituals of the Ancients chest, then uses it to hit 20 Crusader Zombies with glowing white arms inside the Excavation Site. When a tablet drops, pick it up; every player needs the upgraded Iron Fist.",
      },
      {
        title: "Open the Crazy Place portal",
        detail:
          "Place each staff on its matching pedestal in the Crazy Place. Kill 100 zombies inside the Crazy Place so their souls enter the central portal. The bright flash and open vortex confirm the portal is active.",
      },
      {
        title: "Free Samantha",
        detail:
          "Deploy the upgraded Maxis Drone into the open portal. After it flies upward, hold Use on the blue rock in the center to access the teleporter and trigger the ending.",
      },
    ],
    versionNote:
      "The BO2 quest has generator and difficulty gates. Staff construction and upgrades are substantial prerequisite sub-guides; this walkthrough assumes all four are ready before starting the quest steps.",
  },
  tranzit: {
    title: "Tower of Babble — Maxis path",
    source: "https://callofduty.fandom.com/wiki/Tower_of_Babble",
    sourceName: "Call of Duty Wiki: Tower of Babble",
    prerequisites: [
      "Set the match to Original difficulty.",
      "At least two players are required for the Maxis route.",
      "Build two Turbines at the Bus Depot and obtain EMP Grenades from the Mystery Box.",
      "This route requires the power to be turned off during the pylon sequence.",
    ],
    steps: [
      {
        title: "Build and activate the power switch",
        detail:
          "Reach the Power Station. Enter through the outhouse and collect the switch parts in the Power Lab: the circuit, severed arm, and lever. Place them at the blueprint to build the switch, then turn the power on so Maxis can begin his instructions.",
      },
      {
        title: "Prepare two Turbines and EMP Grenades",
        detail:
          "At the Bus Depot, build Turbines from the mannequin, fan, and toy-plane parts. At least two players should carry one each. Use the Mystery Box until someone gets EMP Grenades.",
      },
      {
        title: "Turn the power back off",
        detail:
          "After Maxis asks for it, return to the Power Station and switch the power off. Leave it off while completing his route.",
      },
      {
        title: "Charge the pylon during a lightning strike",
        detail:
          "Find the pylon in the cornfield beside the road between the Farm and Power Station. When lightning is directly overhead and the Avogadro appears, place both Turbines beneath the pylon. Keep them powered until Maxis indicates the pylon needs a living energy source.",
      },
      {
        title: "Use the EMP on the Avogadro",
        detail:
          "Wait until the Avogadro is directly beneath the pylon, then throw an EMP Grenade to kill it there. Keep both Turbines emitting power; if either shuts down, replace it and repeat the pylon charge.",
      },
      {
        title: "Connect two separate street lamps",
        detail:
          "Pick up the Turbines and carry them to two different street lamps. The Bus Depot and Diner lamps are convenient and do not attract Denizens. Place one Turbine at each lamp at the same time to finish the Maxis route.",
      },
    ],
    versionNote:
      "This is the Maxis route. TranZit also has a separate Richtofen route with different prerequisites and steps.",
  },
  buried: {
    title: "Mined Games — Richtofen path",
    description: "Complete Richtofen's side of the Buried quest to power the guillotine and tower.",
    source: "https://callofduty.fandom.com/wiki/Mined_Games",
    sourceName: "Call of Duty Wiki: Mined Games",
    prerequisites: [
      "Original difficulty. Four players are required for the final steps.",
      "Build the Paralyzer and obtain Vulture Aid, Galvaknuckles, and a Time Bomb.",
      "Build the NAV table if you also plan to complete Buried's endgame.",
    ],
    steps: [
      {
        title: "Build and charge the guillotine",
        points: [
          "Build it beside the Saloon using the satellite dish (Saloon roof), wire spool (Gunsmith), crystal (tunnels), and antenna (Barn).",
          "Use the Paralyzer to power the four red orbs: between Saloon and Candy Shop, by the Church entrance, in the upper tunnel, and in the Maze foliage.",
        ],
      },
      {
        title: "Collect and charge the lantern",
        points: [
          "Knock the purple lantern from the air with a timed grenade as it travels from the Courthouse.",
          "Kill at least 10 Witches in the Mansion while carrying the lantern.",
          "Place the charged lantern on the symbol on the Gunsmith roof.",
        ],
      },
      {
        title: "Decode the tunnel signs",
        points: [
          "Use the tic-tac-toe cipher on the code above the Gunsmith roof symbol.",
          "Decode the three sign names, then hit their matching signs in the tunnels with Galvaknuckles or the Bowie Knife.",
          "The order does not matter. The glowing wisp appears when all three are hit.",
        ],
      },
      {
        title: "Guide the wisp to the guillotine",
        points: [
          "Equip Vulture Aid to see the wisp; pass through it within 15 seconds each time it relocates.",
          "Follow it through town to the guillotine and lure zombies close to it.",
          "Kill zombies touched by the wisp until Richtofen confirms the guillotine is charged.",
        ],
      },
      {
        title: "Find the switch in Round Infinity",
        points: [
          "Place a Time Bomb on the guillotine bench and have all four players stand around it.",
          "Activate it to enter Round Infinity; search the scattered Victis bodies for the switch before the 60-second timer ends.",
          "Return to the guillotine and install the switch.",
        ],
      },
      {
        title: "Set the Maze levers",
        points: [
          "Find the four colored levers on the Maze gates and pull all four in an order.",
          "After all are pulled, check that each lever sparks. If not, reset and try another order.",
          "If the yellow lever is missing from a gate, search the hedges near the fountain.",
        ],
      },
      {
        title: "Make the wish",
        points: [
          "Interact with the fountain by the Church and Mansion.",
          "Shoot every metal target before it disappears: 20 by the Candy Shop/Courthouse, 23 at the Mansion windows, 19 in the Saloon, and 22 by the Jail.",
          "All four target groups complete Richtofen's Mined Games quest.",
        ],
      },
    ],
    versionNote:
      "This guide covers Richtofen's path; Maxis's path uses the gallows and different lantern, wisp, and final objectives. Round Infinity switch search is timed and requires four players.",
  },
  "die-rise": {
    title: "High Maintenance — Maxis path",
    description: "Activate the Die Rise tower for Maxis; this route requires a full four-player team.",
    source: "https://callofduty.fandom.com/wiki/High_Maintenance",
    sourceName: "Call of Duty Wiki: High Maintenance",
    prerequisites: [
      "Original difficulty and four players are required.",
      "Turn on the power, build the NAV table and four Trample Steams.",
      "Have a sniper rifle ready. Do not buy the Bowie Knife or Galvaknuckles before the Ballistic Knife step.",
    ],
    steps: [
      {
        title: "Activate the elevator symbols",
        points: [
          "Have all four players stand on the gold rings atop the four marked elevators at the same time.",
          "Avoid elevators near the top of their shafts; they can crush players.",
        ],
      },
      {
        title: "Step on the floor symbols in sequence",
        points: [
          "Find the four gold floor symbols: by the M14, above the AK-74u, on the roof by Semtex, and past the SVU-AS by the Cafeteria.",
          "Try a sequence until all four light in order. The order changes each match; reset and try again if the symbols go dark.",
        ],
      },
      {
        title: "Release and collect the energy balls",
        points: [
          "Use a sniper rifle to shoot the small ball from each dragon's mouth.",
          "Pick up the two balls beneath the lion statues beside the Olympia to commit to Maxis's route.",
        ],
      },
      {
        title: "Charge the balls in the Buddha room",
        points: [
          "Kill 15 zombies on the ground floor of the Buddha room without killing any elsewhere.",
          "Have a player who has not bought the Bowie Knife or Galvaknuckles fire a Pack-a-Punched Ballistic Knife in the room.",
          "Wait for Maxis's confirmation before continuing.",
        ],
      },
      {
        title: "Bounce both balls through Trample Steams",
        points: [
          "Place four Trample Steams on the lion symbols: spawn stairs, first room by Quick Revive, and two rooftop spots by the elevators.",
          "Face each Steam toward the lion shown in its symbol.",
          "Place both balls on the Steams and confirm the orange surge reaches the radio tower.",
          "Get the Galvaknuckles after the surge.",
        ],
      },
      {
        title: "Decode the Mahjong order",
        points: [
          "Find the four colored compass tiles and four matching colored number tiles around the map.",
          "Match each direction to its number by color; the number gives the order for that side of the tower.",
          "North faces the Trample Steam room; use opposites to identify South, East, and West.",
        ],
      },
      {
        title: "Activate the tower",
        points: [
          "Melee the four tower posts with the Galvaknuckles in the decoded direction order.",
          "A strong orange surge and Maxis dialogue confirm completion.",
          "If the order fails, wait until the next round before trying again.",
        ],
      },
    ],
    versionNote:
      "This guide covers Maxis's route. Richtofen's route uses the same opening and tower code but different ball, zombie-symbol, and Trample Steam tasks.",
  },
  "mob-of-the-dead": {
    title: "Pop Goes the Weasel",
    description: "Break the cycle on Alcatraz by completing the setup, audio logs, and final bridge encounter.",
    source: "https://callofduty.fandom.com/wiki/Pop_Goes_the_Weasel",
    sourceName: "Call of Duty Wiki: Pop Goes the Weasel",
    prerequisites: [
      "At least two players; one must be Weasel. The quest is unavailable on Easy.",
      "Build the plane and ride it to the Golden Gate Bridge at least three times.",
      "Unlock the Hell's Retriever, obtain the free Blundergat, and complete the Spoon quest.",
    ],
    steps: [
      {
        title: "Unlock the Hell's Retriever and free Blundergat",
        points: [
          "Feed the three Cerberus heads and collect the Hell's Retriever in the Citadel Tunnels.",
          "Throw the Retriever at all five hidden blue skulls: by Juggernog, the docks, the roof, a lit cell near spawn, and a pole outside the Warden's Office.",
          "Collect the free Blundergat from the table by Speed Cola in the Warden's Office.",
        ],
      },
      {
        title: "Ride the plane three times",
        points: [
          "Build the plane and ride it to the Golden Gate Bridge.",
          "Return to Alcatraz by the electric chairs and repeat until the bridge has been visited three times.",
        ],
      },
      {
        title: "Obtain the Spoon",
        points: [
          "Throw a grenade or Hell's Retriever at the poster in a cell near the Warden's Office.",
          "Enter Afterlife, pass through the revealed doorway, and zap the spoon by the crack in the wall.",
          "Throw the Hell's Retriever at the spoon on the Cafeteria table behind the barrier.",
        ],
      },
      {
        title: "Enter the number sequence",
        points: [
          "After the third bridge trip, enter Afterlife at the Citadel Tunnels' spiral staircase.",
          "Use the number pad to enter 101, 481, 386, and 872; the order does not matter.",
          "Listen for the confirmation; repeat the sequence if it fails.",
        ],
      },
      {
        title: "Listen to the five audio logs",
        points: [
          "Collect each headphone drop only after the previous recording finishes.",
          "Follow the route: Citadel staircase, near Double Tap, walkway between the Warden's Office and Cafeteria, Cafeteria-to-Infirmary stairs, then stairs to the roof.",
        ],
      },
      {
        title: "Break the cycle",
        points: [
          "Board the plane again; all players enter Afterlife and revive themselves at the bridge.",
          "As Weasel, kill the other mobsters to break the cycle.",
          "If the other players kill Weasel instead, the cycle continues.",
        ],
      },
    ],
    versionNote:
      "The full ending needs at least two players and one must be Weasel. The final choice determines whether the cycle breaks or continues.",
  },
  "der-eisendrache": {
    title: "My Brother's Keeper",
    description: "Recover the MPD from the past, charge the Keeper, and complete the final fight.",
    source: "https://callofduty.fandom.com/wiki/My_Brother%27s_Keeper",
    sourceName: "Call of Duty Wiki: My Brother's Keeper",
    prerequisites: [
      "Turn on the power and build the Wrath of the Ancients.",
      "Upgrade a bow, build the Ragnarok DG-4, and activate the Death Ray at least once.",
      "Open the Undercroft and teleport to the past.",
    ],
    steps: [
      {
        title: "Shoot the four teleporter beacons",
        points: [
          "Return the upgraded bow to its box and take the original Wrath of the Ancients from the Family Crypt.",
          "In the Undercroft teleporter room, shoot the four electrified rods above the teleporter until their tips turn orange.",
          "Switch back to the upgraded bow when the Margwa growl confirms success.",
        ],
      },
      {
        title: "Shoot four sparking objects",
        points: [
          "Find and shoot the sparking object with an upgraded bow; only one of eight objects sparks at a time.",
          "Check the Quick Revive office phone, Double Tap truck tire, box above Double Tap, globe by Samantha's room, power-switch pillar phone, Barracks clock, Church radio by Speed Cola, and fireplace clock.",
          "Repeat for four different objects in the same round. Shooting a non-sparking object or waiting too long resets the step until next round.",
        ],
      },
      {
        title: "Collect the safe code in the past",
        points: [
          "Use the Undercroft teleporter while it is glowing purple.",
          "Pick up the fuse and read the three symbols on the safe; write them down top to bottom.",
          "Return to the present and set the Death Ray to Protect.",
        ],
      },
      {
        title: "Open Groph's safe",
        points: [
          "Enter the three symbols at the terminal by the Clock Tower.",
          "Take the keycard and two large fuses from the safe in the lab.",
          "Return the Death Ray to Destroy and install both fuses in its side coils.",
        ],
      },
      {
        title: "Complete both memory games",
        points: [
          "Activate one five-screen terminal by the Clock Tower or Rocket Pad.",
          "Memorize the four symbols on the lower screens, then press each symbol when shown above.",
          "Repeat at the other terminal with its new layout. If the second game fails, redo both.",
        ],
      },
      {
        title: "Retrieve the Vril Generator",
        points: [
          "Press the green button behind the Death Ray to destroy the Clock Tower bell.",
          "Pick up the Vril Generator beside the crashed rocket in the Upper Courtyard.",
          "Repeat the past-teleport setup, insert the keycard, and take the stone tablet from the case.",
        ],
      },
      {
        title: "Charge the tablet at four Keeper stops",
        points: [
          "Place the Vril Generator in the Family Crypt to summon the Keeper.",
          "At each of its four stops, stand in the white circle and get kills with the bow color shown on-screen.",
          "At the Double Tap stop, place the stone tablet in the wall slot first.",
        ],
      },
      {
        title: "Open the Moon Pyramid",
        points: [
          "After the Keeper finishes its route, go to the Undercroft and let it open the pyramid.",
          "Insert the soul canister taken from Groph's safe into the empty MPD corner.",
          "Prepare for the boss fight before entering the arena.",
        ],
      },
      {
        title: "Defeat the Keeper",
        points: [
          "Place each player's Ragnarok trap on a blue floor tile to enter the arena.",
          "When the Keeper charges a shockwave, trap it with Ragnarok and shoot its glowing chest.",
          "Repeat damage phases, clear the Panzer rounds, then collect the Summoning Key.",
          "Take the Key to the Clock Tower terminal to trigger the ending.",
        ],
      },
    ],
    versionNote:
      "Solo players need only their chosen upgraded bow for the four Keeper circles. A failed safe code or second memory game can require repeating earlier steps.",
  },
  "shadows-of-evil": {
    title: "Apocalypse Averted",
    description: "Complete the district rituals, upgrade the swords, capture the Shadowman, and stop the Apothicon.",
    source: "https://callofduty.fandom.com/wiki/Apocalypse_Averted",
    sourceName: "Call of Duty Wiki: Apocalypse Averted",
    prerequisites: [
      "The full ending requires four players. With fewer players, the quest ends after capturing the Shadowman.",
      "Unlock Pack-a-Punch, build the Rocket Shield, and obtain the Apothicon Servant and Lil' Arnies.",
      "Build the Civil Protector and collect all four character-specific swords.",
    ],
    steps: [
      {
        title: "Complete all four district rituals",
        points: [
          "Nero / Easy Street: In Beast Mode, shock the crane meter to drop its crate; take the Lawyer's Pen to Nero's apartment altar.",
          "Floyd / Waterfront: In Beast Mode, grapple to the hanging crate and knock it down; take the Champion's Belt to the Anvil Gym altar.",
          "Jack / Canals: In Beast Mode, break the crate and shock the volt meter behind the marked brickwork; take the Detective's Badge to Ruby Rabbit.",
          "Jessica / Footlight: In Beast Mode, grapple to the walkway crate and knock it down; take the Producer's Toupee to the Black Lace altar.",
          "Place each item and the Summoning Key at its matching altar, then survive the Keeper attack.",
          "Take the Gateworm reward from each altar and place all four in the Rift to open Pack-a-Punch.",
        ],
      },
      {
        title: "Unlock and charge the Apothicon Swords",
        points: [
          "Ride the Tram and note the three symbols in the windows.",
          "In Beast Mode, shock the matching three symbols by the Rift to reveal the sword statue.",
          "Take an egg, charge it at all four Apothicon statues (12 kills at each), then return it to the statue for your sword.",
        ],
      },
      {
        title: "Upgrade each sword",
        points: [
          "At your character's ritual altar, take the Arch-Ovum from the Keeper.",
          "Complete the four red-circle trials by killing the Margwas that spawn.",
          "Return to the altar and trade the Arch-Ovum and sword for the Reborn Keeper Sword.",
        ],
      },
      {
        title: "Capture the flag for each character",
        points: [
          "At Nero's ritual site, collect the flag and carry it to the purple ground markers.",
          "Defend it at each marker until the chime; return it to the altar to complete that character's flag.",
          "Repeat the flag route for all four characters. A destroyed flag can be recovered in the Rift.",
        ],
      },
      {
        title: "Capture the Shadowman",
        points: [
          "In the Sacred Place, have every player interact with their Keeper pedestal.",
          "When the Shadowman's shield drops, damage him and interact with the Summoning Key table while he is near it.",
          "If he resets, reactivate all four pedestals and try again.",
        ],
      },
      {
        title: "Stop the Apothicon",
        points: [
          "Kill purple Margwas until Beast Mode pedestals relight.",
          "In Beast Mode, activate the electrical box at each of the three Tram stations.",
          "Have the fourth player call the Tram; once it hits the Gateworm, shock the three Keepers in the center.",
          "The final cutscene confirms completion.",
        ],
      },
    ],
    versionNote:
      "Four players are required for the final Apothicon step. Earlier ritual, sword, and Shadowman steps can be completed with fewer players, but do not grant the full ending.",
  },
  "zetsubou-no-shima": {
    title: "Seeds of Doubt",
    description: "Recover the three elevator cogs, reach the secret bunker, and save Takeo.",
    source: "https://callofduty.fandom.com/wiki/Seeds_of_Doubt",
    sourceName: "Call of Duty Wiki: Seeds of Doubt",
    prerequisites: [
      "Solo-friendly. Obtain the Skull of Nan Sapwe and keep an Anywhere But Here! GobbleGum.",
      "Build the KT-4 and upgrade it to the Masamune; complete every Trial of the Ancients.",
      "Bring a Gas Mask, Zombie Shield, bucket, and at least two seeds.",
    ],
    steps: [
      {
        title: "Reveal the elevator blueprint",
        points: [
          "In the Bunker Living Quarters, use the Skull to mesmerize the paper by the purple water.",
          "Mesmerize the hidden wall beside the inoperable elevator to reveal its missing cog slots.",
        ],
      },
      {
        title: "Find cog 1: the hidden room",
        points: [
          "Use Anywhere But Here! after revealing the elevator to teleport into the room above Lab A.",
          "Pick up the cog and leave through the hole in the wall or use the GobbleGum again.",
        ],
      },
      {
        title: "Find cog 2: the cargo plane",
        points: [
          "Plant seeds, water them with blue water, and shoot each plant with the KT-4 once per round for three rounds.",
          "Harvest a pod containing a flak shell and load it into the FlaK 88 cannon.",
          "When the cargo plane crosses the cannon's aim, fire; search the smoking crash site for the cog.",
        ],
      },
      {
        title: "Find cog 3: the electrified zipline",
        points: [
          "Finish every player's Ancients trial and wait for lightning to strike the challenge platform.",
          "Stand on the platform with the Zombie Shield equipped to charge it.",
          "Use a melee strike to electrify the Lab A–Docks zipline control. Ride the line and melee again to drop onto the dock below for the cog.",
        ],
      },
      {
        title: "Activate the elevator",
        points: [
          "Install all three cogs in the generator beside the elevator and activate it.",
          "Before riding, ensure every player has a Gas Mask and one player has the Masamune.",
          "Ride down together; shoot the glowing parts of the three vines blocking the hallway.",
        ],
      },
      {
        title: "Defeat the Giant Thrasher",
        points: [
          "Enter the chamber and shoot the glowing spore on its arm with the Masamune to start the fight.",
          "Survive the waves while waiting for each of the four weak-spot spores to appear.",
          "Shoot every exposed spore with the Masamune. The ending cutscene begins when the Thrasher falls.",
        ],
      },
    ],
    versionNote:
      "Cog locations are randomized for the downed plane. The Masamune upgrade, KT-4 construction, and Skull acquisition are setup tasks; the linked guide covers those buildables.",
  },
  ascension: {
    title: "Casimir Mechanism",
    source: "https://callofduty.fandom.com/wiki/Casimir_Mechanism",
    sourceName: "Call of Duty Wiki: Casimir Mechanism",
    prerequisites: [
      "Four players are required for the simultaneous switch step.",
      "Turn on the power and buy at least one perk before the Space Monkey round.",
      "Have a Gersch Device, Matryoshka Dolls, a Thunder Gun, and a Pack-a-Punched Ray Gun ready.",
      "Launch the rocket to open the Pack-a-Punch area before starting the timed pressure-plate step.",
    ],
    steps: [
      {
        title: "Activate the first node",
        detail:
          "Get the Gersch Device from the Mystery Box. In the PhD Flopper room (Widow's Wine room in Chronicles), find the high-pitched whistling near the rubble and throw the device at the small glowing generator outside, to the left of the MP5K/RK5 area. Once the generator is pulled in, go to the Lunar Lander pad nearest Stamin-Up and hold Use on the large terminal in the corner. Wait for the node-confirmation audio.",
      },
      {
        title: "Press all four switches during a Space Monkey round",
        detail:
          "When the monkeys attack, locate the small red switch beside each of these perk machines: Juggernog, PhD Flopper/Widow's Wine, Speed Cola, and Stamin-Up. Have all four players press their switch at nearly the same time. A success tone confirms the node; a buzz means you need to retry on a later monkey round.",
      },
      {
        title: "Hold the pressure plate for two minutes",
        detail:
          "After launching the rocket, gather all players on the pressure plate in the room just before Pack-a-Punch. Leave a slow zombie far away if possible. Stay on the plate and avoid shooting, grenades, or other actions for the full two-minute countdown. The round-ending blast and a third light on the node indicate success.",
      },
      {
        title: "Collect the letters spelling LUNA",
        detail:
          "Use the Lunar Landers to pass through the floating letters in this order: L at the pad nearest Stamin-Up, U on the ride back to the spawn pad, N at the pad nearest Speed Cola and the Sickle, then A on the ride back to Stamin-Up. One player must ride while another calls the lander to each destination. Confirm all four node lights are lit.",
      },
      {
        title: "Free Gersh from the final orb",
        detail:
          "Return to the Stamin-Up lander room and find the glowing orb beside the node. Throw a Gersch Device so the orb is pulled into its black hole, then damage the orb with the upgraded Ray Gun, Thunder Gun, and Matryoshka Dolls before the black hole closes. In the original Black Ops version, use one of each device/weapon. The Black Ops III Chronicles version may require additional hits; keep applying the listed damage until Gersh confirms the step.",
      },
    ],
    versionNote:
      "Chronicles renames PhD Flopper to Widow's Wine and changes some weapon/perk availability. Weapon damage requirements at the final orb differ by version.",
  },
  "shangri-la": {
    title: "Time Travel Will Tell",
    source: "https://callofduty.fandom.com/wiki/Time_Travel_Will_Tell",
    sourceName: "Call of Duty Wiki: Time Travel Will Tell",
    prerequisites: [
      "Four players are required.",
      "Turn on the power and have the 31-79 JGb215 wonder weapon (The Fractalizer in Chronicles).",
      "Bring an explosive weapon and Spikemores (Black Ops) or Trip Mines (Chronicles).",
      "A Napalm Zombie is needed later. Keep rounds low and leave one alive when you need time.",
    ],
    steps: [
      {
        title: "Start the eclipse",
        detail:
          "Turn on the power. Have all four players interact with one of the four dials around Quick Revive in the starting room at the same time. The eclipse and the meteor above the temple confirm the past has been reached.",
      },
      {
        title: "Make Brock and Gary respond",
        detail:
          "Find the button by the MPL in Black Ops (Pharo in Chronicles) and activate it. Wait for the trapped explorers to finish speaking; the matching floor tiles will then appear around the spawn-side areas.",
      },
      {
        title: "Pair the matching floor symbols",
        detail:
          "During the eclipse, have one player stand on a tile and call out its symbol while another player searches the opposite area for its match. Step on each matched pair together until all tiles disappear. If a pair is wrong, the puzzle resets; avoid standing on a tile while its partner is being identified.",
      },
      {
        title: "Trigger the water-slide plate",
        detail:
          "Start another eclipse. Put three players on the grate at the bottom of the water slide; the fourth rides down and hits the small switch on the slide. The added weight and impact activate the plate and complete the step.",
      },
      {
        title: "Move the first crystal through the geyser",
        detail:
          "Use an explosive or Ray Gun to knock the diamond off the waterfall. Shoot the fallen diamond with the 31-79 JGb215 to shrink it, then knife it so it travels down the water slide to the geyser. Launch it from the geyser toward the tower; a replacement diamond signals success.",
      },
      {
        title: "Open the gas line",
        detail:
          "At the Pack-a-Punch tunnel's pressure plate, turn the nearby gas pipe wheel four times. Listen for the characters to say the gas has receded, and check for visible leaks along the route from the MPL entrance toward the power room.",
      },
      {
        title: "Light the tunnel leaks with a Napalm Zombie",
        detail:
          "During the same eclipse, lure a calm Napalm Zombie from the MPL entrance through the tunnel so its fire ignites the leaks. Return to the pipe and lower the now-raised lever before the eclipse ends. The characters' lava dialogue confirms success.",
      },
      {
        title: "Plug the four tunnel holes",
        detail:
          "Start another eclipse. In the MP5K tunnel, use Spikemores or Trip Mines to plug all four holes in the wall; positioning the traps directly in front of the openings helps. Then hold Use on the protruding brick by the waterfall boulder to return to the present.",
      },
      {
        title: "Activate all twelve wall panels",
        detail:
          "Return to the past and knife all twelve small panels: five in spawn, two in the mudroom, two by the minecart, two in the Stakeout room, and one by the left power switch. When all are lit, destroy the snare trap beyond the minecart gate with an explosive. Character dialogue confirms the step.",
      },
      {
        title: "Enter the radio code on the temple dials",
        detail:
          "Listen to the radio beside the minecart gate for the code 16-1-3-4. Travel to the past and set the four temple dials, in order from the eclipse-button side, to 16, 1, 3, and 4. A new diamond above the temple confirms the code was accepted.",
      },
      {
        title: "Charge the crystals and release the dynamite",
        detail:
          "In the present, activate the radio by the statue near the Pack-a-Punch stairs. Return to the past and knife the four gongs that resonate with the hanging crystal until the Treyarch symbol appears and the crystals glow yellow. Use the 31-79 JGb215 on a crystal to bounce the beams; stand below the dynamite so a player catches it when it falls.",
      },
      {
        title: "Shrink the meteor",
        detail:
          "While still in the past, shoot the crystal above the mud-pit temple with the 31-79 JGb215 to strengthen the beam. The beam sequence strikes the large meteor and shrinks it into the temple.",
      },
      {
        title: "Deliver the dynamite and claim the Focusing Stone",
        detail:
          "With the dynamite carrier, go to the now-open wall behind the Pack-a-Punch machine and hand the dynamite to Brock through the opening. Return to the present, climb back to the altar, and hold Use on the Focusing Stone to finish the quest.",
      },
    ],
    versionNote:
      "Black Ops uses Spikemores; Chronicles uses Trip Mines and renames the 31-79 JGb215 to The Fractalizer. The final stone grants all perks to the player who picks it up.",
  },
};

const gameTabs = document.querySelector("#game-tabs");
const mapSearch = document.querySelector("#map-search");
const mapList = document.querySelector("#map-list");
const mapCount = document.querySelector("#map-count");
const guidePanel = document.querySelector("#guide-panel");
const coverage = document.querySelector("#coverage");

let activeGame = games[0];
let activeMap = activeGame.maps[0];

function renderTabs() {
  gameTabs.innerHTML = games
    .map(
      (game) => `
        <button class="game-tab" type="button" data-game="${game.id}" aria-pressed="${game.id === activeGame.id}">
          <span class="tab-short">${game.shortLabel}</span>
          <span class="tab-full">${game.label}</span>
        </button>
      `,
    )
    .join("");
}

function renderMaps() {
  const query = mapSearch.value.trim().toLocaleLowerCase();
  const visibleMaps = activeGame.maps.filter((map) => map.name.toLocaleLowerCase().includes(query));
  mapCount.textContent = `${visibleMaps.length} ${visibleMaps.length === 1 ? "MAP" : "MAPS"}`;

  if (!visibleMaps.includes(activeMap)) {
    activeMap = visibleMaps[0] ?? null;
  }

  if (visibleMaps.length === 0) {
    mapList.innerHTML = '<p class="empty-list">No maps match that search.</p>';
  } else {
    mapList.innerHTML = visibleMaps
      .map(
        (map, index) => `
          <button class="map-item" type="button" data-map="${map.name}" aria-current="${map.name === activeMap?.name}">
            <span class="map-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="map-name">${map.name}</span>
            <span class="map-arrow" aria-hidden="true">↗</span>
          </button>
        `,
      )
      .join("");
  }

  renderGuide();
}

function renderGuide() {
  if (!activeMap) {
    guidePanel.innerHTML = `
      <div class="guide-empty">
        <span class="empty-symbol" aria-hidden="true">⌕</span>
        <p id="guide-title">No map selected</p>
        <span>Try another search or choose a different game.</span>
      </div>
    `;
    return;
  }

  const mapNumber = String(activeGame.maps.indexOf(activeMap) + 1).padStart(2, "0");
  const walkthrough = activeMap.questId ? walkthroughs[activeMap.questId] : null;
  const isReady = Boolean(walkthrough);
  const isNoQuest = activeMap.status === "no-quest" && !isReady;
  const title = isNoQuest ? "No main quest on this map" : isReady ? walkthrough.title : "Walkthrough in progress";
  const description = isNoQuest
    ? activeMap.note ?? "This map has no multi-step main Easter Egg quest to complete."
    : isReady
      ? activeMap.questId === "ascension"
        ? "Follow the nodes in order to repair the Casimir Mechanism and free Gersh."
        : activeMap.questId === "shangri-la"
          ? "Help Brock and Gary break the temple's time loop and claim the Focusing Stone."
          : activeMap.questId === "the-giant"
            ? "Activate the hidden beacon and find the three objects Maxis sends across the map."
            : activeMap.questId === "call-of-the-dead"
              ? "Free the crew trapped below PhD Flopper and recover the Golden Rod."
                : activeMap.questId === "moon"
                  ? "Complete Richtofen's plan at the Moon Pyramid Device and trigger the final rocket sequence."
                  : activeMap.questId === "origins"
                    ? "Complete the staff trials, open the Crazy Place portal, and free Samantha."
                    : activeMap.questId === "tranzit"
                      ? "Follow Maxis's instructions to power the pylon and connect the street lamps."
                      : walkthrough.description ?? "Follow the ordered checklist to complete this map's Easter Egg."
      : "This map is in the archive. A detailed, ordered walkthrough is still being documented.";
  const detail = isNoQuest
    ? "This entry is intentionally marked as having no main quest. Small secrets, songs, and side Easter Eggs may still be present."
    : "Prerequisites, locations, interactions, and step-completion cues will be added here after the walkthrough is checked.";

  const walkthroughMarkup = walkthrough
    ? `
      <div class="prerequisites">
        <p class="eyebrow">BEFORE YOU START</p>
        <ul>${walkthrough.prerequisites.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <ol class="walkthrough-steps">
        ${walkthrough.steps
          .map(
            (step) => {
              const points =
                step.points ??
                step.detail
                  .split(/(?<=[.!?])\s+|;\s+(?=[A-Z0-9])/)
                  .map((point) => point.trim())
                  .filter(Boolean);

              return `
              <li class="walkthrough-step">
                <span class="step-index" aria-hidden="true"></span>
                <div>
                  <h4>${step.title}</h4>
                  <ul class="step-points">${points.map((point) => `<li>${point}</li>`).join("")}</ul>
                </div>
              </li>
            `;
            },
          )
          .join("")}
      </ol>
      <p class="version-note">${walkthrough.versionNote}</p>
      <a class="source-link" href="${walkthrough.source}" target="_blank" rel="noreferrer">Source reference: ${walkthrough.sourceName} ↗</a>
    `
    : `
      <div class="coming-soon ${isNoQuest ? "coming-soon--complete" : ""}">
        <span class="coming-icon" aria-hidden="true">${isNoQuest ? "✓" : "↳"}</span>
        <p><strong>${isNoQuest ? "No main quest steps" : "Field notes pending"}</strong><br>${detail}</p>
      </div>
    `;

  guidePanel.innerHTML = `
    <div class="guide-topline">
      <span>${activeGame.shortLabel} <span class="footer-divider">/</span> MAP ${mapNumber}</span>
      <span class="guide-status ${isNoQuest || isReady ? "guide-status--complete" : ""}"><span class="status-dot" aria-hidden="true"></span> ${statusLabels[isReady ? "ready" : activeMap.status]}</span>
    </div>
    <div class="guide-content">
      <div class="map-emblem" aria-hidden="true"><span>${activeGame.shortLabel}</span><b>115</b></div>
      <p class="eyebrow">${isNoQuest ? "QUEST STATUS" : "EASTER EGG FIELD GUIDE"}</p>
      <h2 id="guide-title">${activeMap.name}</h2>
      <p class="guide-description">${description}</p>
      ${
        isReady
          ? `
            <div class="guide-divider"></div>
            <div class="steps-heading">
              <div><p class="eyebrow">QUEST WALKTHROUGH</p><h3>${title}</h3></div>
              <span class="step-count">${walkthrough.steps.length} ORDERED STEPS</span>
            </div>
            ${walkthroughMarkup}
          `
          : `
            <div class="guide-divider"></div>
            <div class="steps-heading">
              <div>
                <p class="eyebrow">${isNoQuest ? "ARCHIVE NOTE" : "QUEST WALKTHROUGH"}</p>
                <h3>${title}</h3>
              </div>
              <span class="step-count">${isNoQuest ? "STATUS VERIFIED" : "NOT PUBLISHED"}</span>
            </div>
            ${walkthroughMarkup}
          `
      }
    </div>
    <div class="guide-footnote"><span>◈</span> ${
      isNoQuest
        ? "Side quests and hidden secrets are tracked separately from the main quest."
        : isReady
          ? "Steps are adapted into a concise field guide; check the linked reference for version-specific details."
          : "Walkthroughs will be published only when their steps can be followed in order."
    }</div>
  `;
}

function renderCoverage() {
  const mapTotal = games.reduce((total, game) => total + game.maps.length, 0);
  coverage.textContent = `${games.length} GAMES · ${mapTotal} MAP ENTRIES · ${Object.keys(walkthroughs).length} QUEST GUIDES`;
}

gameTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-game]");
  if (!button) return;

  activeGame = games.find((game) => game.id === button.dataset.game);
  activeMap = activeGame.maps[0];
  mapSearch.value = "";
  renderTabs();
  renderMaps();
});

mapList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-map]");
  if (!button) return;

  activeMap = activeGame.maps.find((map) => map.name === button.dataset.map);
  renderMaps();
});

mapSearch.addEventListener("input", renderMaps);

renderTabs();
renderCoverage();
renderMaps();
