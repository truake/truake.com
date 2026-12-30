// Newest first. Each entry has a stable URL even when a newer build ships.
export const posts = [
  {
    slug: "return-current",
    date: "2026-12-30",
    category: "Playtest 0.5.18",
    title: "Return Current",
    description:
      "I hit the target in front of me. The one I wanted was behind me. For about a quarter of a second, I could still get both.",
    image: "current-cross",
    alt: "Aureate lands below the target and cuts a gold line across the first impact.",
    video: "return-current",
    videoCaption: "One strike, one boost. Four Ironwake builds, then Circuit, Aureate, Redbreak and Crownline. Windows playtest, 31 seconds.",
    sections: [
      {
        heading: "The light was still on",
        body: [
          "Aureate has a short window for a stronger strike after a boost. In a test we pressed the button 600 milliseconds after takeoff. The light was on. The blade landed a moment later and the bonus had gone.",
          "Now the game remembers when it accepted the swing. We kept the same protection time. You can still get hit while the blade comes down.",
          "That timing matters on the way out, too. Land a direct hit and two contacts light up for 240 milliseconds. Boost while they’re lit and your path discharges on landing. Even the last hit on a dying enemy can start a return.",
        ],
        figure: "current-contact",
        caption: "The two contacts above Ironwake mark the moment to move. The heat you get back is capped at three points from that hit.",
      },
      {
        heading: "Who’s going to walk through here?",
        body: [
          "With Ironwake I aim for the thickest part of the crowd. Circuit can fork into a target just off the line. With Aureate I watch the two enemies on either side of the one I struck.",
          "Redbreak and Crownline make me look further back. Redbreak leaves a hot trail for late arrivals. Crownline slows pursuers, buying time to turn around.",
        ],
        figure: "current-brakes",
        caption: "Watch the target on the left cross Crownline’s blue line. A second of slow opens a gap.",
      },
      {
        heading: "Leave a tool behind",
        body: [
          "Ironwake gets two choices on the expedition floor. The Rivet Maul catches the flanks. The Arc Welder Lance reaches the back row. Take the Coolant Drum to shed heat on a boost, or leave a Service Drone to hit the same patch of floor twice after you leave.",
          "Put the drone on the lance and it guards a narrow seam. Put it on the maul and it covers the impact circle. Same backpack, different place to lead a crowd.",
        ],
        figure: "current-bay",
        caption: "The first stop in Maintenance Bay. Choose an arm now, then a pack at the next stop. This loadout lasts one expedition.",
      },
      {
        heading: "Try the same swing twice",
        body: [
          "In the Windows build, open the Fusion Lab with G, then press T. Pick Ironwake with 1 and switch the arm with Z or the pack with X. Press G to watch, or strike with Space and boost down with S and Shift as the contacts light up.",
          "Practice pays nothing. Press N to start fresh. Bank a victory and TC-00 keeps its progress alongside the battery of the faction you took out. The other four batteries stay where you left them.",
        ],
        figure: "current-sentry",
        caption: "The drone stays on the lance’s seam as Ironwake moves away. Captured with automated inputs on a temporary save. Truake Studio. Original work by Rock Lam. Artwork made with AI assistance.",
      },
    ],
  },
  {
    slug: "the-boundary",
    date: "2026-12-30",
    category: "Key art",
    title: "Across the red cable",
    description:
      "One side carries a scarred orange battery. The other holds an open cube frame. Here is how the companion theatrical poster and character sheets connect the two.",
    image: "the-boundary",
    poster: true,
    posterCaption: "The Boundary · English theatrical poster",
    alt: "Oliver stands on the harbor line under a deep night sky while Alistair watches from above. Eleanor, Emily, Rowan, Niko and Mara frame TC-00 and the inverted city.",
    sections: [
      {
        heading: "Night on the harbor line",
        body: [
          "Last Train placed Oliver against a warm harbor dusk. For The Boundary, we turned the sky down to midnight blue and moved the supporting cast closer to the line where the tracks meet the inverted city.",
          "The sentence between father and son stays where it was: “Dad, this is the world I want.” Against the dark plate, the amber casing of TC-00 and the red ribbon of the orbital boundary read first, before you even trace the crane towers on the bridge.",
        ],
        figure: "night-shift.jpg",
        figureWidth: 1600,
        figureHeight: 900,
        caption: "Night Shift · Wide ensemble study pairing the harbor crew beneath Oliver, Alistair and TC-00.",
      },
      {
        heading: "What the cable connects",
        body: [
          "In the Crosscurrent diptych, we stripped the background down to blueprint navy and drew a single continuous red line from Oliver’s shoulder strap to Alistair’s hand.",
          "Oliver holds TC-00: a closed, portable cell built to survive when a workshop chassis gives out. Alistair holds an open structural cube—clean geometry with nothing left inside to break. Every argument in the campaign comes back to those two objects.",
        ],
        figure: "crosscurrent.jpg",
        figureWidth: 1448,
        figureHeight: 1086,
        caption: "Crosscurrent · Character diptych of Oliver Sora Whitcomb and Sir Alistair Haruka Whitcomb.",
      },
      {
        heading: "Two stacked lines of type",
        body: [
          "Both theatrical sheets use the same two-line Arcade Cut wordmark that sits on the title screen. Keeping TRUAKE stacked above CUBE leaves breathing room on either side for credits and lets the railbed stay visible beneath Oliver’s shoes.",
          "These posters and character plates are promotional key art, not in-game screenshots. Original story by Rock Lam. Developed by Truake Studio, with illustrations created using AI assistance from our character designs.",
        ],
      },
    ],
  },
  {
    slug: "five-factions",
    date: "2026-12-29",
    category: "Playtest 0.5.17",
    title: "Five frames, one input",
    description:
      "Every mech uses the same three combat keys. We put all five fusions on one reel, ran 15,360 draft simulations, and found a 50-millisecond blind spot.",
    image: "lab-all-five",
    alt: "All five faction mechs marked complete on the Fusion Lab floor.",
    video: "five-factions",
    videoCaption: "Ironwake, Circuit, Aureate, Redbreak and Crownline firing their signature fusions back to back. Windows playtest 0.5.17, 23 seconds.",
    sections: [
      {
        heading: "Same buttons, five places to stand",
        body: [
          "Every expedition starts with Space to strike, Shift to boost and Q for Overdrive. We didn’t want five separate control schemes. We wanted the floor itself to look different depending on which battery you brought.",
          "Drop Ironwake’s anchor and you start herding enemies into a straight lane for Rail Hammer. Switch to Circuit and you look for the two farthest edges of a pack so Fork Lightning hits both ends. Aureate wants the toughest target parked right on the intersection of Crosscut.",
        ],
        figure: "ironwake-recharge",
        caption: "Ironwake lines up a Rail Hammer shockwave inside its four-second anchor zone.",
      },
      {
        heading: "Do you have to force the recipe?",
        body: [
          "Each run puts twelve shared modules in the deck alongside two cards that belong only to your mech. To check whether a signature fusion was too rare—or quietly mandatory—we ran 1,024 fixed seeds per faction across three drafting habits: 15,360 simulated runs in total, with no rerolls.",
          "When a player follows the + FUSION badge whenever it appears, 51.5% of runs assemble the full four-part fusion by pick ten, and 98.0% finish it by pick fifteen. Just as important, we ran five full keyboard playthroughs ignoring faction cards completely. All five still cleared the Correction Lattice on shared evolutions alone.",
        ],
        figure: "crownline-field",
        caption: "Crownline’s Long Arm holds a lane for two extra pulses, slowing ordinary pursuers while leaving guardians unaffected.",
      },
      {
        heading: "Fifty milliseconds on the blade",
        body: [
          "Recording the five-mech reel exposed a quiet friction on Aureate. On a 650-millisecond phase window, pressing Space at 550 milliseconds triggered Crosscut cleanly. Pressing at 600 milliseconds—while the prompt was still lit—landed as an ordinary swing because the buff expired during the 83-millisecond downstroke.",
          "If the HUD says a strike is armed, pressing the button right then should count. Fixing that rule—and asking how an escape boost could turn into your next attack—led directly into 0.5.18’s Return Current.",
        ],
        figure: "aureate-window",
        caption: "Aureate’s phase window indicator in combat. Automated playtest capture on an isolated save.",
      },
    ],
  },
  {
    slug: "the-guest-list",
    date: "2026-12-29",
    category: "Playtest 0.5.17",
    title: "The guest list",
    description:
      "We got a busload of people through three crossings and past a defense tower. Then a woman with a red umbrella gave her name at the desk.",
    image: "shelter-hall",
    alt: "A woman waits with a red umbrella at a closed brass lift. Celeste explains why the lift checks names.",
    sections: [
      {
        heading: "Three times",
        body: [
          "That’s how many times she’s spelled her name. It still isn’t on the list. Through the glass on the other side of the hall, you can see the beds.",
          "Private Safety picks up at the service entrance, just after Civil Defense. You keep the mech you brought across the bridge. There’s nobody here to fight.",
        ],
        figure: "shelter-choice",
        caption: "The fan, the breaker and the city line. Fly over to any of them to read the terms before you connect.",
      },
      {
        heading: "Somebody has to turn the handle",
        body: [
          "The private feed keeps air moving over every occupied bed. It also keeps checking names. Throw the red breaker and you can force the lift open, but the fans will need turning by hand.",
          "The breaker puts a live strip across the floor. Wait for the gap and fly through. We put a trip switch on it after watching a pilot get caught in the same spot three times.",
        ],
        figure: "shelter-warning",
        caption: "Aureate at the breaker. The amber strip is the warning. The discharge follows the same line.",
      },
      {
        heading: "One group at a time",
        body: [
          "There’s still an old cable under the floor. Follow it across the hall, relay by relay, and you can run the lift on city power. It takes a few more trips.",
          "In our Windows playtest, press S after banking Civil Defense, or B then S from the title if you’ve already cleared it. The shelf has space for three more recordings. You can try every connection without spending or earning a single point of battery XP.",
        ],
        figure: "shelter-relay",
        caption: "Redbreak at the last relay. English gameplay captured with automated inputs on a temporary save. Original story by Rock Lam. Illustrations made with AI assistance.",
      },
    ],
  },
  {
    slug: "someone-waved-back",
    date: "2026-12-28",
    category: "Playtest 0.5.16",
    title: "Someone waved back",
    description:
      "We sent the power to the cooling tower. It took us a whole expedition to find out who was watching from the other side of the harbor.",
    image: "chain-platform",
    alt: "Emily tells Oliver how the pump crew lit the bridge by hand. A train waits at the platform with its doors open.",
    sections: [
      {
        heading: "A window in the ward",
        body: [
          "At the first junction in Last Train, there’s enough power for the train or the tower. We picked the tower. By the time the train came in, the pump crew had lit the bridge one lamp at a time.",
          "We banked our cargo and went straight into Borrowed Light. Eleanor was waiting on the radio. The children in her ward had seen the tower light come back. “They waved until someone waved back.”",
        ],
        figure: "chain-window",
        caption: "Eleanor on the night shift. Send power to the train first and she’ll open the call differently.",
      },
      {
        heading: "Where did Fork Lightning go?",
        body: [
          "Circuit fired Fork Lightning 57 times on the way out of the port. At the hospital we had one rank of Chain Arc and no fusion. We’d have to put it together again.",
          "The four points we’d earned for TC-00 were still there. So were Circuit’s 14 XP and one token. The other four faction batteries hadn’t moved.",
        ],
        figure: "chain-bank",
        caption: "Our first report. NEXT takes the same battery into another episode with a fresh mech.",
      },
      {
        heading: "Eight calls on the shelf",
        body: [
          "We sent our test pilot through all four episodes without going back to the title screen. After a restart, Eleanor’s call was still there.",
          "R on the title screen opens the recordings. Listen as often as you like. The battery balance stays put. To play a mission again, use B and choose the episode. After Civil Defense, the last mission in this build, N reads REPLAY.",
        ],
        figure: "chain-recordings",
        caption: "Four openings and the four endings we reached. English Windows playtest with automated keyboard input. Story by Rock Lam. Illustrations made with AI assistance.",
      },
    ],
  },
  {
    slug: "civil-defense",
    date: "2026-12-28",
    category: "Playtest 0.5.15",
    title: "Civil defense",
    description:
      "Oliver can’t remember the number of the last bus out of the city. He remembers the woman with the red umbrella. She kept letting people go ahead of her.",
    image: "defense-queue",
    alt: "Oliver points out a red umbrella in the queue for the last orange bus at the city gate.",
    sections: [
      {
        heading: "One plug, two sockets",
        body: [
          "If you shared Emily’s drawing in Odessa, the little pump is running backwards, draining the underpass. If you sealed the original, the truck that collected it is carrying stretchers.",
          "Commander Hale wants TC-00 to power the shield and the guns on the bridge. Emily has already pulled the lead for the guns. That leaves the shield and the civilian grid.",
        ],
        figure: "defense-connection",
        caption: "We took the city grid. The other socket sends M-03 to keep the road shocks away while you’re inside its shield.",
      },
      {
        heading: "Wait for the van",
        body: [
          "Fly just ahead of the windshield and the bus will follow you. Get too far ahead and it stops. On the first crossing that feels like a mistake. Then you see the little white van trying to keep up.",
          "On grid power, each crossing has a breaker off to one side. Reach it, then get back to the bus. You can clear the road of enemies and still have a busload of people waiting for you.",
        ],
        figure: "defense-breaker",
        caption: "Circuit leaves the convoy to close a breaker. There are three crossings before the tower.",
      },
      {
        heading: "Let the tower take the shot",
        body: [
          "Stand by a relay and wait for the sights to stop moving. Now dodge. The tower just shot its own relay. On the shield route you’ll need to do that twice.",
          "In the internal Windows playtest, bank Open Socket and press N. Already finished it in 0.5.14? Press B, then 4 on the title screen.",
        ],
        figure: "defense-tower",
        caption: "The tower’s final salvo pattern. Captured from an English Overload run with automated keyboard input. Original story by Rock Lam. Illustrations made with AI assistance.",
      },
    ],
  },
  {
    slug: "open-socket",
    date: "2026-12-28",
    category: "Playtest 0.5.14",
    title: "Open socket",
    description:
      "The man who taught Niko to solder always saved him half an apple. This morning the apple is still in his lunch tin.",
    image: "socket-apple",
    alt: "Niko recognizes a lunch tin on a workbench in Odessa. A sliced apple sits next to a sandwich. The coats are still on their hooks.",
    sections: [
      {
        heading: "Six months’ wages",
        body: [
          "That’s what the factory wanted for a spare part for a water pump. Somebody in the workshop made a copy. Somebody else traced Emily’s signature, right down to the wobble at the end.",
          "Twelve people died when the plasma chamber collapsed. Emily has a new drawing. Her limiter can run the pump, but it cuts the power if you plug in a weapon.",
          "You can seal the original or let the workshop print her revision. This time, we let it print.",
        ],
        figure: "socket-drawing",
        caption: "The two editions on the bench. The forged signature stays out of circulation either way.",
      },
      {
        heading: "Catch the next cart",
        body: [
          "A cart rolls across the upper rail. The next one comes back along the lower rail. With the original sealed, catching one gives your mech a plate that takes a single hit for you.",
          "With Emily’s drawing out in the open, catching a cart sends a strike the whole length of the rail. There’s a reason to wait until the line fills up. Just don’t wait too long.",
        ],
        figure: "socket-cart",
        caption: "Circuit on the bench line. Let one roll get through and the press starts cutting wider plates.",
      },
      {
        heading: "Watch the coils",
        body: [
          "A cross lights up under your feet. Step diagonally out of it before the jaws come down. When the coils go blue, close in.",
          "Open Socket follows either ending of Borrowed Light. In the internal Windows playtest, bank the hospital run and press N, or press B then 3 from the title. Your 0.5.13 recording works too.",
        ],
        figure: "socket-cross",
        caption: "The Blueprint Engine in Chamber Zero. Captured from an Overload run with automated keyboard input. Original story by Rock Lam. Illustrations made with AI assistance.",
      },
    ],
  },
  {
    slug: "borrowed-light",
    date: "2026-12-27",
    category: "Playtest 0.5.13",
    title: "Borrowed light",
    description:
      "Three beds, three lamps and a switchboard that wants your battery ID. In our second story, the choice follows you from the ward to lunar quarantine.",
    image: "ward-dark",
    alt: "Eleanor calls TC-00 from a dark hospital ward. Across the water, the cranes at the port are still visible.",
    sections: [
      {
        heading: "The little one by the window",
        body: [
          "The last train has pulled in. Upstairs, Eleanor wants the lights back on in the children’s ward. The offices can wait.",
          "Give the switchboard your battery ID and it starts the lamps and the monitors in order. Keep your ID to yourself and Emily finds the old wiring. One switch can light a bed and leave the one next to it in the dark.",
          "Try it until all three lamps stay on. The child by the window can read again. The monitors are still off.",
        ],
        figure: "ward-lights",
        caption: "Local power. Those same switches send a jolt through the floor in combat. On the registered route, a green lane repairs your frame instead.",
      },
      {
        heading: "A reading from the Moon",
        body: [
          "Emily finds the ward circuit in a quarantine log. Someone has checked the shape of the sample. The space for the manufacturer is blank.",
          "Line up the three arrows and remember the order. In the next fight, each arrow points to an edge where the scan can’t reach you. The first time the ground lights up, look for the mark you just set.",
        ],
        figure: "ward-observer",
        caption: "One pass of a P.L.E.C.O. observer. The symbols below it read Reality, Fact and Fake.",
      },
      {
        heading: "Two locks, no signature",
        body: [
          "In this run we took Circuit through without a pass. The frame stopped taking damage twice. Each time, we had to cross the floor to the lit pad while the boss kept firing. A dodge preserves the charge you’ve already built up.",
          "Borrowed Light follows either ending of Last Train in our internal Windows playtest. Bank the port run and press N, or press B then 2 at the title screen. A port recording from 0.5.12 works too.",
        ],
        figure: "ward-lock",
        caption: "From a full Overload run with automated keyboard input. Illustrations made with AI assistance. Original story by Rock Lam.",
      },
    ],
  },
  {
    slug: "last-train-signal",
    date: "2026-12-27",
    category: "Playtest 0.5.12",
    title: "One live line",
    description:
      "A passenger waves a torch from a stalled train. The cooling tower needs the same power. Which socket do you take first?",
    image: "signal-bridge",
    alt: "On the port bridge at dusk, a passenger holds a light against the window of the last train. Oliver calls his father on the radio.",
    sections: [
      {
        heading: "One window is still lit",
        body: [
          "Oliver sees the light. His father sees the pumps overheating. There’s enough current to start one line, and no time to get them to agree.",
          "You play the battery. There’s no dialogue wheel for TC-00. You fly over to a socket and make contact.",
        ],
        figure: "signal-junction",
        caption: "The train on the left, the tower on the right. We took Ironwake to the train first.",
      },
      {
        heading: "The other line is still your problem",
        body: [
          "By the time we had cleared the docks, steam was blowing across the cooling deck. We had to reach the valve before we could start the tower.",
          "On the other route the pumps are already running. You cross the deck the other way, reset a railway switch and put the train back on power. Nobody on board knows which way you went.",
        ],
        figure: "signal-valve",
        caption: "The stripe fills before the vents open. Getting caught sends the battery back to the last connection.",
      },
      {
        heading: "Someone stayed behind",
        body: [
          "There’s one person left on the platform when the train gets in. Take the train route and Oliver tells you who he’s waiting for.",
          "Last Train is an optional port story in our internal Windows playtest. Press B at the title screen. Enter still goes straight to combat. The ending is kept separately from the payout, so listening to it again never charges the battery twice.",
        ],
        figure: "signal-platform",
        caption: "From a full five-sector run with automated keyboard input. The port illustrations were made with AI assistance. Original story by Rock Lam.",
      },
    ],
  },
  {
    slug: "dodge-drill",
    date: "2026-12-27",
    category: "Playtest 0.5.11",
    title: "Dodge it again",
    description:
      "Door Null gave Circuit 1.10 seconds to get out of a square. We let it land, then tried the same attack again without restarting the expedition.",
    image: "dodge-preview",
    alt: "Circuit stands inside Door Null’s marked square at Ironwake Docks. The clock is stopped at 1.10 seconds.",
    sections: [
      {
        heading: "The square that ended our run",
        body: [
          "One minute and 23 seconds into our second expedition, the automatic arc was still firing. Circuit was standing still. Door Null drew a square around the mech, and we stayed inside it.",
          "In the last build, the report told us to leave the marked square. Fair enough. What we wanted was another go at that exact step.",
          "Press V on a defeat report to take the last attack back to the same floor. The clock waits for you. We pressed Space and stood still a second time, just to see where it landed.",
        ],
        figure: "dodge-hit",
        caption: "First attempt. The blue flash lands on Circuit. The hit counter goes up, but the drill takes no health.",
      },
      {
        heading: "How far do you have to move?",
        body: [
          "Press R and look just to the right of the square. The check mark is one place you can reach on foot. After a miss, the left panel shows which direction to try.",
          "We held D for a few steps. No boost. You can go any way you like, as long as you’re outside when the square closes.",
        ],
        figure: "dodge-guide",
        caption: "Same spot, same warning. You can start the clock by moving. The check mark is a suggestion, not a pickup.",
      },
      {
        heading: "0.73 seconds to spare",
        body: [
          "We were clear for almost three quarters of a second. In a boss fight, the safe lane can be too far away to reach on foot. In that case the drill suggests a boost just before impact instead.",
          "Esc takes you back to the same report. The previous expedition’s four points of TC-00 charge and 14 points for Circuit are still there. Practice adds nothing to either battery.",
        ],
        figure: "dodge-evade",
        caption: "Two attempts, one dodge. Captured with automated keyboard input in the Windows playtest, after a defeat in the second sector.",
      },
    ],
  },
  {
    slug: "bank-the-run",
    date: "2026-12-26",
    category: "Playtest 0.5.10",
    title: "What survives a run?",
    description:
      "Circuit fired Fork Lightning 51 times in one expedition. In the next, it never came online. Look at the two batteries on the right to see what carried over.",
    image: "run-preview",
    alt: "Circuit clears the final sector with four evolutions and 51 uses of Fork Lightning. The two batteries show pending XP.",
    sections: [
      {
        heading: "The shortest bars on the screen",
        body: [
          "Seven minutes, 34 seconds. Three guardians, one Correction Frame and 1,756 kills. We took these pictures during a pair of automated keyboard runs in the Windows playtest.",
          "In the first picture the XP totals still read zero. The stripes show the charge waiting to be saved. Press Enter to bank it. If the save fails, the cargo stays on the report so you can try again before quitting.",
          "Now look at the picture below. TC-00 gained four points. Its next level adds one point to your base strike, whichever mech you take out. Circuit gained 14 points toward its own talent. The other four faction batteries didn’t move.",
        ],
        figure: "run-banked",
        caption: "The same run after banking. TC-00 has 4 of 240 XP and Circuit has 14 of 180. Neither has leveled up yet.",
      },
      {
        heading: "One square too late",
        body: [
          "We pressed N and took Circuit straight back out. In the docks we stopped dodging. The automatic arc kept working for a while, but Door Null caught the mech inside a marked square at 1:23.",
          "The final hit now comes with a dodge cue. Below it are the parts we missed. We had Stormfall again, but no Cable Whip or Rocket Surge. Without those two parts there’s no Live Wire, and without Live Wire there’s no Fork Lightning.",
          "The numbers on the right are still four and 14. The second run paid nothing. It couldn’t take back the first one.",
        ],
        figure: "run-retry",
        caption: "143 kills, no seals. Fork Lightning is locked. The missing parts show the ranks from this attempt, not inventory for the next one.",
      },
      {
        heading: "A rematch with the build",
        body: [
          "From either a defeat or a banked report, G opens the Fusion Lab with the same mech selected. Hold a direction and tap Shift near a target to see the lightning hit both ends of the chain.",
          "The lab lends you a finished build. Press N for another expedition and you’re back to Chain Arc at rank one. The battery progress stays on your computer, even after you close the game.",
        ],
        figure: "run-practice",
        caption: "The next screen after the defeat. Circuit is waiting in the lab with both evolutions and a fresh counter.",
      },
    ],
  },
  {
    slug: "combat-cues",
    date: "2026-12-26",
    category: "Playtest 0.5.9",
    title: "Where is my mech?",
    description:
      "Follow Circuit through a wall of orange light. A small chevron, two brackets and a boost timer help you find your next move against the Correction Frame.",
    image: "circuit-scan",
    alt: "A white chevron points to Circuit just left of the Correction Frame as orange scan lanes cross the arena.",
    sections: [
      {
        heading: "Look just above the cockpit",
        body: [
          "There are two machines in the middle of that screenshot. The large white cube is the boss. The little strip of green circuit board on its left is you.",
          "Now look at the opening of the same fight below. The chevron follows Circuit, even when a punch kicks the hull back. The two short brackets appear when an enemy gets right up against you, a pack closes in or a boss is near. At the top of the room the chevron moves underneath the mech to stay clear of the health bar.",
          "Prefer the bare silhouette? Turn off Mech Marker in settings. The route arrow still points to your next pickup.",
        ],
        figure: "circuit-marker",
        caption: "Before the first scan, Circuit sits between two cyan brackets, directly below the boss.",
      },
      {
        heading: "Can I get out in time?",
        body: [
          "In the first picture, the Shift gauge above Q has one second left. Circuit is just clear of the first orange lane. Take one more step toward the boss and you’ll have to walk out of the scan before it fires.",
          "In the foundry below, Shift is ready and the Fork Lightning key is lit. A target is close enough for the chain to start. Hold a direction and tap Shift to get out and send lightning back through the pack.",
        ],
        figure: "circuit-ready",
        caption: "Circuit in the Slag Foundry. The lower gauge tracks the boost. The upper row also checks for a target.",
      },
      {
        heading: "How long will this last?",
        body: [
          "Ironwake has four seconds after Q to land a Rail Hammer strike inside its anchor. Step out and the fusion row tells you to get back. Step in with a target in reach and Space lights up.",
          "Redbreak has a different question. After the explosion, how much longer can the fire do the work? The timer below shows one second of burning left. It’s safe for Redbreak to walk through that green fire.",
        ],
        figure: "redbreak-timer",
        caption: "The French playtest reads EN FEU on the left. Redbreak has already moved on to the next group.",
      },
    ],
  },
  {
    slug: "fusion-lab",
    date: "2026-12-26",
    category: "Playtest 0.5.8",
    title: "Try the combo first",
    description:
      "What does the fourth part of a build buy you? Take five fully equipped mechs into the Fusion Lab, try the timing, then take your favorite out on a fresh run.",
    image: "lab-circuit",
    alt: "Circuit boosts through the practice floor. Fork Lightning connects the targets and strikes both ends of the chain.",
    sections: [
      {
        heading: "A boost is enough",
        body: [
          "A card can tell you that Fork Lightning strikes both ends of a chain. It’s much easier to see where to aim when six machines are standing still and nothing is shooting back.",
          "Pick Circuit with 2 on the title screen. G opens the Fusion Lab. Press G again to watch the combo. When the targets reset, hold W and tap Shift. Look for two bolts, one at each end of the blue arc.",
          "The demo runs through the same attacks you’ll use in a real fight. It can light up the damage counter, but the bar under a mech’s tab only lights up when you land the combo yourself.",
        ],
      },
      {
        heading: "Move the second hit",
        body: [
          "Switch to Aureate with 3. Boost toward the center target, then strike while the phase guard is up. Crosscut leaves another blade across the first. The target at the crossing takes both hits.",
          "Press R to set the targets back up. Try approaching from the side. You can change the angle without having to find the four parts all over again.",
        ],
        figure: "lab-crosscut",
        caption: "Aureate’s two cuts cross on the middle target. Japanese playtest.",
      },
      {
        heading: "Three targets before the blast",
        body: [
          "The three small machines in front of Redbreak have just enough health to make a clean opening strike useful. Take them out with Space to fill the scrap gauge, then press Q. Watch the damage counter after the explosion. The green fire keeps ticking for another two seconds.",
          "Ironwake and Crownline both start with Q. Ironwake needs a follow-up strike inside the anchor. Crownline’s longer suppression field starts working immediately.",
        ],
        figure: "lab-embers",
        caption: "The explosion is over. Afterburn is still hitting the remaining targets in the green circle. French playtest.",
      },
      {
        heading: "Pick a mech, leave the gear",
        body: [
          "Press N to start an expedition with the mech on the floor and the difficulty shown on the button. Esc goes back without changing your selection. Practice gives no battery XP, tokens or credits.",
          "Out in the bay you’re back to a level-one Chain Arc. The + FUSION mark on a card means that rank still counts toward one of your two evolutions. Once a support module reaches level two, the mark disappears. Level three can still be worth taking, but you don’t need it to finish the pair.",
        ],
        figure: "lab-draft",
        caption: "Circuit’s opening choices all help build Fork Lightning. The strip below the cards shows which ranks you still need.",
      },
    ],
  },
  {
    slug: "dual-evolutions",
    date: "2026-12-22",
    category: "Playtest 0.5.7",
    title: "When two evolutions meet",
    description:
      "Two bolts hit opposite ends of a crowd. A hammer sends a shockwave down a lane. Five new ways to put a second evolution to work in Truake Cube.",
    image: "fork-lightning",
    alt: "Circuit boosts between two orange rail warnings. A blue arc links the crowd and lightning comes down at both ends.",
    sections: [
      {
        heading: "Leave a little space",
        body: [
          "The first time I saw Fork Lightning, I wanted every enemy in one tight knot. That turns out to be a good way to waste a bolt.",
          "With Live Wire, Circuit sends a chain through up to five targets on a boost. Add Stormfall and lightning lands on the first and last targets. An enemy in both blasts takes damage once. Skim a longer line of machines and you can catch two groups with one boost.",
          "It takes four parts. Raise Cable Whip to 3 and Rocket Surge to 2 for Live Wire. Take Chain Arc to 3 and Aftershock to 2 for Stormfall. Whichever pair you finish last switches the fusion on. There’s no extra card to wait for.",
        ],
        figure: "fork-draft",
        caption: "One rank short. The strip below the three cards previews what taking Aftershock will do.",
      },
      {
        heading: "A line or a crossing?",
        body: [
          "Ironwake can combine Anchor Forge and Pile Driver for Rail Hammer. Drop an anchor with Overdrive. The first strike inside it sends a shockwave through the line. You have four seconds to get the angle right.",
          "Aureate wants the target right at the point of impact. Pair Mirror Cut with Razor Halo to get Crosscut. The phase strike leaves a second cut across the first. A machine caught at the intersection takes both hits.",
        ],
        figure: "crosscut",
        caption: "Aureate’s second blade crosses the first in the docks. Japanese playtest.",
      },
      {
        heading: "Two uses for Cold Fusion",
        body: [
          "Redbreak builds up scrap with three kills. Use Overdrive, let Slag Bomb go off, then draw the next wave through the green fire. With Afterburn, the floor stays hot for two seconds and only enemies burn.",
          "On Crownline the same shared evolution pairs with Lockdown. Long Arm keeps the field open for five seconds instead of three. Recasting moves the field, so if there’s still a crowd inside, it can pay to wait.",
        ],
        figure: "afterburn",
        caption: "Redbreak has already moved. The green fire is still burning where the bomb went off. French playtest.",
      },
      {
        heading: "What goes home",
        body: [
          "The report now counts how many times your fusion fired. That number can tell you something the kill count can’t: did you actually get to use the build you spent the run putting together?",
          "Bank the rewards and TC-00 keeps its progress. The faction battery you brought gets its own share. The next mech starts without the cards.",
        ],
        figure: "long-arm-report",
        caption: "Crownline, five sectors and three guardian keys. The 105 in the top right counts Long Arm activations, not kills. Spanish playtest, before banking.",
      },
    ],
  },
  {
    slug: "last-train",
    date: "2026-12-21",
    category: "Key art",
    title: "The same sunset",
    description:
      "A strip of light in Alistair’s glasses connects him to the boy on the tracks. Here’s how we built the new Truake Cube poster around that reflection.",
    image: "last-train",
    poster: true,
    alt: "Oliver stands on a railway beneath his father Alistair. A strip of sunset crosses one lens of Alistair’s glasses. TC-00 floats at Oliver’s side.",
    sections: [
      {
        heading: "“Dad, this is the world I want.”",
        body: [
          "Oliver has to look up to say it. His father takes up half the sky.",
          "We tried putting the two of them face to face. It made for a good fight poster, but we lost something about the scale of a parent in a child’s life. In Last Train, Oliver has just enough room to plant both feet on the tracks. His father could almost block out the sun.",
          "Follow the light from the harbor up to Alistair’s glasses. The narrow orange reflection in the dark lens is the same sunset Oliver can see from the tracks.",
        ],
      },
      {
        heading: "A city upside down",
        body: [
          "At first glance, the band behind Oliver’s shoulder looks like a bank of clouds. Look again and the buildings are hanging from it. We wanted the boundary between worlds to pass through an ordinary place, somewhere you might wait for the last train home.",
          "Even here, TC-00 is small enough to carry. In the game, the machine you build lasts one expedition. The battery is what comes back with you.",
        ],
      },
      {
        heading: "Room for the railway",
        body: [
          "A single line of lettering stretched almost all the way across the harbor. We stacked TRUAKE above CUBE instead and drew the outline around the letters. The two steps in the edge let the rails run right up to Oliver’s shoes.",
          "Last Train is promotional artwork, not a scene from the playable build. Original story by Rock Lam. Truake Studio created the illustration with AI assistance using our character designs.",
        ],
      },
    ],
  },
  {
    slug: "faction-skills",
    date: "2026-12-21",
    category: "Playtest 0.5.6",
    title: "One boost, five builds",
    description:
      "Circuit wants a crowd. Aureate wants a clean line through it. The difference now shows up in the first three cards of an expedition.",
    image: "circuit-draft",
    alt: "Circuit can take Cable Whip, Rocket Surge or Chain Arc at the first upgrade.",
    sections: [
      {
        heading: "A boost through the pack",
        body: [
          "Imagine a row of enemies with two stragglers hanging back. With Circuit, I want to skim the row and let the current jump to the stragglers. With Aureate, I line up the row, boost and time my first strike before the protection wears off.",
          "Those moves start in the same place: the first upgrade after four kills. Circuit gets Cable Whip and Rocket Surge next to Chain Arc. Aureate sees Satin Edge and Phase Fold next to Slipstream. You can take the familiar card, or start assembling a move only this frame can make.",
        ],
        figure: "aureate-draft",
        caption: "Aureate's first choice. The two small tracks on each card show the parts of a recipe.",
      },
      {
        heading: "When the two parts click",
        body: [
          "Bring the arm skill to level three and its pack partner to level two. The evolution activates immediately. For Circuit that means Live Wire: a boost jumps electricity through up to five targets. Aureate gets Mirror Cut, a second hit along the path of the first strike made under phase protection.",
          "The first gate gives the move another twist. Open Relay readies an arc on boost and primes a piercing strike. Silent Step gives Aureate a short window of protection after striking. Each signature takes the place of one standard circuit. The other two are still on the table.",
        ],
        figure: "aureate-gate",
        caption: "At the first gate, Aureate can take Silent Step or switch to a different circuit.",
      },
      {
        heading: "The other three frames",
        body: [
          "Ironwake can drop an anchor with Overdrive, then hammer the same patch of ground to vent heat. Redbreak turns three kills into fuel for a delayed blast. Crownline holds a position and pulses damage through its command field.",
          "These are choices for one run. All five frames still have access to the same four shared evolutions. Banking a victory advances TC-00 and the faction you took into the field. The cards stay behind.",
        ],
        figure: "circuit-victory",
        caption: "Live Wire alongside three shared evolutions. This run is over, but the payout has not yet been banked.",
      },
    ],
  },
  {
    slug: "five-languages",
    date: "2026-12-20",
    category: "Playtest 0.5.4",
    title: "Five languages, one save",
    description:
      "Korean, Japanese, French and Spanish join English in the Windows playtest. A four-digit kill counter turned out to be a surprisingly useful test.",
    image: "languages",
    alt: "The title screen with the menu open to English, Korean, Japanese, French and Spanish.",
    sections: [
      {
        heading: "Keep your place in the hangar",
        body: [
          "Pick a battery, switch to Overload and then change the language. Your selection should still be there. So should the rank you earned yesterday. The new language menu lives in the top right of the title screen, and the L key cycles through the same five choices.",
          "On first launch the game looks for a supported system language and otherwise starts in English. Once you pick a language, the game remembers it separately from battery progress and control settings.",
        ],
        figure: "circuit-ko",
        caption: "The first gate in Korean. The choice between three circuits takes place while combat is paused.",
      },
      {
        heading: "Can you read it before the next hit?",
        body: [
          "A sentence can be accurate and still fail on the battlefield. In French, the objective for the last fight ran out of room before the boss name ended. In Spanish, a full stability bar cut off its own label. Even the English kill counter needed another look once we crossed 1,000 enemies.",
          "We shortened those prompts and measured them at the sizes used in the game. We also bundled the Japanese and Korean characters the playtest needs so a player can read the upgrade cards without installing fonts.",
        ],
        figure: "upgrade-ja",
        caption: "An early upgrade choice in Japanese. The bars at the bottom track both parts of an evolution.",
      },
      {
        heading: "One run in each language",
        body: [
          "The test route starts in the hangar, crosses all five sectors, banks the final payout and starts again. We ran that route in all five languages against the exported Windows build. These are automated playthroughs. The next check is how the prompts feel to someone seeing the game for the first time.",
          "The demo is still in testing. This update covers the game interface and quick-start guide, not a public download.",
        ],
      },
    ],
  },
  {
    slug: "three-seals",
    date: "2026-12-19",
    category: "Encounters",
    title: "Three seals before the final boss",
    description:
      "The first boss used to arrive before your build had time to take shape. Now three guardians teach you how to survive the last fight.",
    image: "vault",
    alt: "Audit Grid marks squares for deletion in the Registry Vault.",
    sections: [
      {
        heading: "A little room to experiment",
        body: [
          "Our first route went from a maintenance job to a boss fight almost immediately. You could pick up a drill, but there was little time to find out what went well with it. We moved the final fight to the fifth sector and gave each stop along the way a different job.",
          "The Maintenance Bay is still a workshop. Recover the Impact Drill, fit the Cooling Pack and wake up the Vent Core. At the first gate you get to choose a circuit. This is where two runs with the same equipment can start to play very differently.",
        ],
      },
      {
        heading: "Learn one warning at a time",
        body: [
          "At Ironwake Docks, Survey Prism draws a scan line across your path. In the Slag Foundry, Parity Clamp squeezes the floor between two walls. In the Registry Vault, Audit Grid marks individual tiles for deletion. By the third fight, a patch of empty floor can be more valuable than a clear shot.",
          "Each guardian has an escort. The seal only drops when the whole group is gone. You need all three seals to enter the Correction Lattice, and they belong to this run alone.",
        ],
      },
      {
        heading: "The last fight remembers",
        body: [
          "Correction Frame Assembly can replay the scan, the closing walls and the grid. Once you recognize the warning, you can start thinking about where to be when the core opens. We want that moment of recognition to be part of the reward for getting this far.",
          "For a busier route, Overload adds about 60% more ordinary enemies to the middle three sectors. The guardians, the seal requirement and the permanent payout stay the same.",
        ],
      },
    ],
  },
  {
    slug: "stormfall",
    date: "2026-12-19",
    category: "Combat",
    title: "Where the last arc lands",
    description:
      "A bouncing shot, a splash of damage and a lightning strike. How two ordinary upgrades turn into Stormfall.",
    image: "stormfall",
    alt: "Chain Arc jumps between enemies in the Slag Foundry.",
    sections: [
      {
        heading: "Follow the bounce",
        body: [
          "Chain Arc fires on its own. Another rank lets it jump farther through a crowd. Aftershock adds damage around the hit. Take Chain Arc to rank three and Aftershock to rank two and something changes: every third volley calls lightning down on the last target.",
          "That last target matters. A long chain can reach a pack on the other side of the room while the drill is still busy with the nearest threat. We call this evolution Stormfall.",
        ],
        figure: "choice",
        caption: "A level-up offers three modules and shows progress toward a possible evolution.",
      },
      {
        heading: "Two parts, no extra draw",
        body: [
          "There are twelve base modules and four evolutions in the expedition. Each evolution needs a rank-three lead and a rank-two partner. It activates as soon as the pair is ready, without spending another level.",
          "Impact Core and Capacitor become Pile Driver, an eruption that Overdrive can amplify. Satellites and Slipstream unlock Razor Halo, a cutting ring on boost. Fast Cycle and Heat Sink give you Cold Fusion, an echoing Overdrive that vents heat and briefly speeds up your arcs.",
        ],
        figure: "recipes",
        caption: "The pause screen shows all four recipes and the ranks you already have.",
      },
      {
        heading: "Add a circuit",
        body: [
          "A favorite combination here is Stormfall with Static Fuse. The circuit marks targets touched by the arc for three seconds. Get close enough to strike one of them and the mark detonates. The same shot that reaches far across the room now gives you a reason to dive in.",
        ],
      },
    ],
  },
  {
    slug: "the-battery",
    date: "2026-12-19",
    category: "Progression",
    title: "The battery outlives the mech",
    description:
      "The workshop can rebuild an Ironwake frame. The history of your runs lives in the battery you bring back.",
    image: "tc-00",
    alt: "The orange TC-00 battery suspended inside a repair bay.",
    sections: [
      {
        heading: "What goes back to zero?",
        body: [
          "On a new expedition the drill is back in its crate, the seals are gone and your module rack is empty. That is the fun of starting over. But we also wanted something you could recognize as yours, even when the machine around it was gone.",
          "TC-00 is that constant. Its level and experience stay with your local profile between runs. Five faction batteries have separate progression alongside it. Pick one before departure. For this build, every battery powers the same Ironwake chassis.",
        ],
      },
      {
        heading: "Five ways to use one frame",
        body: [
          "Ironwake rewards heavy strikes. Circuit makes the arc fire faster after a boost. Aureate extends the protection you get while boosting. If you tend to charge straight into a crowd, the choice changes what you do when you get there.",
          "Redbreak trades extra heat for more damage after Overdrive. Crownline uses the same pulse to slow nearby ordinary enemies. Earning experience with one faction leaves the other four tracks untouched.",
        ],
      },
      {
        heading: "Bring it home",
        body: [
          "The last step of a successful run is the payout. The report shows what you earned before you commit it. Bank the reward and the next expedition starts with that progress, even after closing the game. A lost or abandoned run costs the unbanked haul, never the levels already stored.",
          "The Windows playtest saves on your computer. There is no account or cloud sync in this build.",
        ],
      },
    ],
  },
];

export type Post = (typeof posts)[number];

export function postDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
