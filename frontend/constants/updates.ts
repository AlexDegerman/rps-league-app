export const UPDATES = [
  {
    version: '4.5',
    label: 'The Friends Update',
    notes: [
      'Friends List: Open your friend list from the More menu to see which friends are online and which Arkalon app they are playing right now.',
      'Add Friends: Find players by Short ID or nickname and send a friend request. Incoming requests wait in your list until you accept or decline them.',
      'Private Chat: Message your friends directly. A badge on the More button shows new friend requests and unread messages.',
      'Private Notes: Write a personal note on any friend to remember who they are. Only you can see it.',
      'Block and Report: Block players you do not want to hear from and report anyone who breaks the rules.',
      'One Friend List Everywhere: Your friends are shared across Arkalon Network and every other Arkalon app, so a friend added here is a friend everywhere.'
    ]
  },
  {
    version: '4.4',
    label: 'The Automatic Relic Loadouts Update',
    notes: [
      'Three Specialized Relic Categories: Partitions all 44 relics across the simulation into three dedicated gameplay types: Prediction, World Boss, and Neon Paradise. Prediction contains core match modifiers and the Neon Keycard spawn relic, World Boss houses encounter damage and chest modifiers, and Neon Paradise encompasses stage-family weights, payout multipliers, and floor cushions.',
      'Dedicated Three-Preset Loadouts: Introduces independent three-slot loadout presets for Prediction, World Boss, and Neon Paradise, empowering players to maintain specialized relic builds for every activity without manual gear conflicts.',
      'Automatic Mode-Driven Loadout Swapping: Adds seamless runtime loadout transitions that automatically equip your World Boss preset when entering raid combat and your Neon Paradise preset upon entering a bonus minigame, immediately restoring your Prediction preset once the mode concludes.',
      'Tabbed Relic Vault Interface: Overhauls the Relic Locker UI with three top-level preset tabs (Prediction, World Boss, and Neon Paradise). Each tab displays its preset equipped slots at the top and cleanly filters the catalog below to show only unequipped relics belonging to that specific mode.',
      'Profile and Drop Routing Integration: Enhances the discovery flow so newly uncovered relics route directly into their corresponding preset slots on equip, and updates player profiles with preset selectors to inspect and manage all three loadout configurations.'
    ]
  },
  {
    version: '4.3',
    label: 'The Neon Paradise Relics Update',
    notes: [
      'Ten Dedicated Neon Paradise Relics: Adds ten new relics to the standard prediction drop pool spanning Common through Mythical rarities, introducing specialized build paths for bonus stage frequency, minigame targeting, payout scaling, and floor protection.',
      'Additive Reward Multipliers: Introduces four stacking point bonus relics: Neon Chip (+10%), Neon Ledger (+20%), High-Roller Marker (+35%), and Paradise Vault (+50%) that combine additively on final bonus payouts.',
      'Stage-Family Selection Biases: Adds Gilded Token (Vaults & Cards), Cybernetic Eye (Arcade & Reflex), and Prism Dice (Gamble & Spin), each granting a +300% selection weight to target specific minigames.',
      'Floor Insurance & Trigger Boosting: Adds the Gilded Cushion (Epic) to raise the guaranteed minimum bonus payout floor from 2x to 3x last bet, alongside the Neon Keycard (Rare) boosting bonus stage appearance rates by +35%.',
      'Heart of the Strip & Rainbow Slam: Introduces an apex Mythical relic granting a 25% chance to duplicate 10x maximum clears into a 20x payout, paired with an animated rainbow x2 slam, subtle screen shake, custom audio sequence (slam, cascade, and fanfare), and exit button protection while animating.',
      'Paradise Grand Slam Achievement: Adds a new Mythical achievement (SLAM) awarded for achieving the 10x maximum payout across all nine Neon Paradise bonus stages, featuring live progression tracking in the codex.'
    ]
  },
  {
    version: '4.2',
    label: 'The Accelerated Event Cycle Update',
    notes: [
      'Faster World Boss Rotation: Reduced World Boss cooldowns from 10-12 minutes to 4-6 minutes, shortened encounters from 60 seconds to 30 seconds, and reduced quiet periods to keep boss raids appearing more frequently.',
      'World Boss Balance Adjustments: Reduced starting boss HP from 4 to 2, lowered player HP contributions, and adjusted DIVN achievement timing to match the faster 30-second encounters.',
      'Increased Global Event Frequency: Reduced Global Event cooldowns from 10-12 minutes to 4-6 minutes and shortened transition periods, creating a more consistent flow of world events.',
      'Festival Acceleration: Reduced Festival vault duration, buff durations, cooldown lockouts, and demo festival timing to allow festivals to appear and rotate faster.',
      'More Frequent Flash Events: Increased Flash Event trigger chance from 5% to 9%, reducing average downtime between surprise events.',
      'Neon Paradise Availability Boost: Increased Neon Paradise trigger chance from 5% to 8% to compensate for shorter event-free windows and maintain accessibility during the faster event cycle.'
    ]
  },
  {
    version: '4.1',
    label: 'The Adaptive Background Music Update',
    notes: [
      'Adaptive Background Music: Added eight BGM tracks with three rotating Base Ambient tracks and five context-aware tracks that dynamically crossfade based on the active game state: Flash Event, Global Event, Festival, World Boss, and Neon Paradise.',
      'Background Music Volume Control: Added a dedicated BGM volume control to the sound settings, allowing players to adjust music independently from other audio.',
      'Keyboard Prediction Shortcuts: Added optional keyboard shortcuts for placing predictions without mouse or touch input: A / ← / 1 for the left pick and D / → / 2 for the right pick.'
    ]
  },
  {
    version: '4.0',
    label: 'Neon Paradise',
    notes: [
      'Neon Paradise: Introduces nine interactive bonus stages that trigger during eligible manual prediction sessions with a combined 8% chance per resolved prediction. All nine stages have equal selection probability.',
      "Nine Bonus Stages: Adds Treasure Vault, Double Down, Wild Prediction, Surge Frenzy, Rainbow Rush, Sniper Challenge, Oracle Vision, Crystal Mine, and King's Vault, each featuring a distinct gameplay format, visual identity, audio design, and reward presentation.",
      'Bonus Payout System: All stages calculate rewards from the last recorded bet, guaranteeing at least 2x the bet and scaling up to 10x. Bonus rewards are added to the existing balance without reducing it.',
      'Nine New Themed Number Tiers: Extends the point progression system from Quattuorquadragintillion through Trequinquagintillion with nine new tiers featuring dedicated visual treatments ranging from mechanical vault and split-risk designs to spectral, tactical, cipher, crystalline, and royal treasure presentations.',
      'Ascension Expansion: Raises the Ascension threshold from 999 x 10^111 to 999 x 10^162, extending endgame progression through the new Neon Paradise number tiers.',
      'Session Protection: Active bonus stages are isolated from Flash Events, Global Events, Festivals, and World Bosses, with server-side session persistence and navigation lockout protecting active runs.',
      '18 New Neon Paradise Achievements: Added 18 achievements covering Neon Paradise progression, individual minigame challenges, maximum rewards, and completion milestones across all nine bonus stages.'
    ]
  },
  {
    version: '3.0',
    label: 'The World Boss Update',
    notes: [
      'World Boss System: Introduces server-wide cooperative raid encounters that replace the prediction arena every 4 to 6 minutes. Four unique bosses rotate through the schedule: Hexurion, Orphion, Fracturon, and Apexion, each with a full CSS-only animation lifecycle covering assembly, idle, hit reaction, pain, and death states, accompanied by unique sound effects for spawning, attacks, taking damage, and defeat.',
      'Collective HP Mechanic: Boss HP scales dynamically with participant count. Joining early contributes up to 2 HP to the shared pool. Winning predictions deal damage. Missing predictions are blocked. A 30-second encounter timer drives the entire raid.',
      "Chest Reward System: Encounter outcome determines chest rarity across six tiers from Common to Rainbow. Defeat rewards Mythical. Retreat rewards are scaled to percentage of HP depleted. All rewards are calculated as a percentage of the player's current point balance.",
      'World Boss Relics: Adds 14 new boss-exclusive relics that drop only from chest rewards, never from predictions. Relics cover flat point bonuses, chest upgrade chance, relic appearance chance, Twin Fortune (25% chest duplication), and Prism Key (enables Rainbow tier).',
      'Three-Slot Relic System: Expands the relic loadout from one slot to three simultaneous equipped relics. Relic swapping is locked during active encounters.',
      'Eight Animated Number Tiers: Integrates eight new high-end animated number styles aligned with World Boss themes, spanning Septentrigintillion to Quattuorquadragintillion: Reinforced Lattice, Hard-Light Breach, Singularity Orbit, Event Horizon, Prism Scanner, Spectrum Corruption, Holographic Monolith, and Obsidian Apex.',
      'Twenty New Achievements: Adds World Boss participation milestones, per-boss kill mastery tracks at 50 kills each, chest opening progression, five high-difficulty meta achievements tied to rare encounter conditions, and World Purifier, a Rainbow-tier achievement requiring all four boss mastery tracks completed.',
      'System Coordination: Active World Boss encounters pause Festival and Global Event timers for the duration. Both systems resume with remaining time intact after the encounter resolves.',
      'Global Event Pacing: Shortens the warning, active, and cooldown phases of Global Events to create a faster gameplay cadence. Events now trigger more frequently with reduced downtime while maintaining the existing event rotation and reward structure.',
      'Damage Leaderboard: Real-time top-3 damage ranking rendered inside the arena UI during encounters, displaying percentage contribution relative to total boss HP.'
    ]
  },
  {
    version: '2.3',
    label: 'The Animated RPS Matches Update',
    notes: [
      'Animated RPS Matches: Pending match cards now animate during the final second before results are revealed.',
      'Match Clash Sequence: Move icons shake, cycle through random moves, then slide together for a center clash before revealing the final outcome.',
      'Polished Result Reveal: Added an impact flash, winner glow, and loser dim effects for a more satisfying match resolution.',
      'Active Match Card Redesign: Updated the active match card to better accommodate the new animated reveal while preserving a clean, compact layout.'
    ]
  },
  {
    version: '2.2',
    label: 'The Live Activity & Quality of Life Update',
    notes: [
      'Priority-Aware Live Activity Feed: Upgraded the footer feed from prediction results into a real-time event stream featuring player milestones, relic discoveries, achievement unlocks, prediction results, and simulated activity.',
      "Automatic Achievement Badge Equipping: Added a new setting, enabled by default, to automatically equip a player's highest rarity achievement badges.",
      'Cosmic Alignment Rarity: Adjusted the Cosmic Alignment achievement from Mythical to Epic.',
      'Fever Festival Limits: Restricted Fever Festival to one activation per win streak cycle.',
      'Achievement Badge Tooltips: Updated badge tooltips to show the unlock requirement directly.',
      "Profile Badge Display: Fixed equipped achievement badges not appearing on other players' profiles.",
      'Fever Mode Visual Refresh: Improved button readability and overall appearance.',
      'Leaderboard Layout Fix: Resolved row alignment issues caused by high rarity achievement badges.',
      'Oracle Knowledge Updates: Expanded and refined gameplay knowledge for more accurate responses.'
    ]
  },
  {
    version: '2.1',
    label: 'Arkalon & Game Systems Update',
    notes: [
      'Dual-Purpose Cognitive Node: Upgrades the match analyst into a unified game guide equipped with a full structural knowledge base covering relics, global and flash events, prestige progression, achievements, and FAQs.',
      'Dynamic Response Slicing: Implements a conditional backend slicing protocol that limits standard match telemetry to 2 sentences while programmatically permitting up to 3 sentences for complex system definitions.',
      'Oracle Persona Alignment: Standardizes the chatbot consultation system instructions to align with the clinical, slightly decayed, and ritualistic voice used in live global event announcements and spoken festival alerts.',
      'Refined Prompt Grounding: Restructures Google Gemini system directives to prevent off-topic queries and enforce clean semantic boundaries between human Predictors and bot Players.',
      'Consultation Suggestions: Replaces some match analysis suggestions with new gameplay questions.'
    ]
  },
  {
    version: '2.0',
    label: 'The Global Events Update',
    notes: [
      'Global Event Orchestrator: Introduces server-wide synchronized events managed by the backend via SSE, following a structured Cooldown, Warning, and Active phase lifecycle.',
      'Oracle Countdown & Warning System: Triggers telemetry warning broadcasts with custom interface timers and spoken countdown alerts during the 30-second warning phase.',
      'Elemental Modifiers: Adds four events: Tidal Surge (+20% payout), Cyclone Blitz (+1 win streak speed), Solar Flare (2x win multiplier), and Mirage Cataclysm (15-50% random phantom payouts).',
      'Eight Animated Number Tiers: Integrates themed tiers spanning Trigintillion to Sextrigintillion, featuring dynamic canvas effects, particle systems, and CSS-driven atmospheric animations.',
      'Thirty-Six New Achievements: Expands long-term progression goals, player statistics tracking, and new badge collections across all element archetypes.',
      'Dynamic UI Transformation: Applies real-time CSS shaders, ticker displays, and card transformations to synchronize the visual identity with the active event element.'
    ]
  },
  {
    version: '1.15',
    label: 'Arkalon Voice Update',
    notes: [
      'Oracle TTS: The Daily Oracle Prophecy now speaks aloud when it appears. Implemented via browser-native Web Speech API with no external dependencies or server cost.',
      'Mythical Cadence Engine: Speech text is transformed before delivery, adding rhythmic micro-pauses between words and at punctuation boundaries for a deliberate, weighted delivery at pitch 0.25.',
      'Festival Voice: All eight festival types now include a dedicated spoken line broadcast in the same SSE payload as the display message. Each line is short-form and optimized for low-pitch TTS delivery.',
      'Audio Controls Popover: The mute button has been replaced by an audio controls interface with independent toggles and volume sliders for Sound FX and Oracle Voice. Both settings persist to localStorage.',
      'Voice Priming: Oracle voices are loaded at app mount and re-fetched at speak time to prevent Chrome async loading from causing silence on first trigger.',
      'Oracle Voice on by default: New and returning users have Oracle Voice enabled automatically. It can be toggled off from the audio controls popover at any time.'
    ]
  },
  {
    version: '1.14',
    label: 'The Onboarding Update',
    notes: [
      'Recovery Code Tutorial: First profile visit now surfaces a focused overlay that auto-scrolls to the recovery section, dims the page, and explains the importance of saving the recovery code before navigating away.',
      'Server-Side Persistence: Tutorial completion is stored in the database and follows the player across devices. The tutorial never repeats regardless of browser or device.',
      'Spotlight Architecture: The onboarding overlay uses live DOM measurement to position a cutout spotlight accurately over the recovery section, including re-measurement during the auto-scroll animation.',
      'Scroll Restoration: The page scroll position is saved before the auto-scroll and restored after dismissal so the player returns to where they were.'
    ]
  },
  {
    version: '1.13',
    label: 'The Relic Protocol',
    notes: [
      'The Reliquary: A permanent account-wide progression system featuring unique Relics across Common, Rare, Legendary, and Mythical tiers.',
      'Anti-Swap Architecture: Implementation of "Socket Commitment" logic to ensure strategic choices are made before events trigger.',
      'Snapshot Technology: Flash Event bonuses (Multipliers and Duration) lock at the moment of trigger to maintain competitive balance.',
      'Socket-Locked Persistence: Charge-based Relics feature deep-state memory, saving progress across sessions and resuming only when re-equipped.',
      'Blueprint Interface: A mobile-first slide-up drawer designed for seamless Relic swapping with a technical, schematic-inspired aesthetic.',
      'Multiplier Slam VFX: Physics-based payout animations that trigger specifically when high-tier Relics like "Soul of the Machine" activate.',
      'Ascension Drop Scaling: Permanent, stacking discovery rate bonuses for all Relic rarities tied to total Chrono-Laps completed.'
    ]
  },
  {
    version: '1.12',
    label: 'The Achievement Update',
    notes: [
      'Global Achievement Codex: Over 70 unique accomplishments across 12 categories, rewarding everything from massive win streaks to specialized Flash Event mastery.',
      'Badge Showcase: Customize your public identity by choosing your Top 5 badges to display on your profile and the global leaderboard.',
      'Goal Telemetry: Locked achievements now display high-contrast requirements and real-time progress bars showing exactly how close you are to the next unlock.',
      'Tiered Upgrading: Higher rarity badges now automatically replace lower-tier versions in your collection to keep your showcase focused on your greatest hits.',
      'Category Hub: Navigate the vast codex easily with a new horizontal category ribbon designed for fast swiping and filtered viewing on mobile devices.',
      'Achievements Leaderboard: Compete for the title of "Grand Archivist" in a new leaderboard tab that ranks players by their total achievement collection.',
      'Rarity Styling: Experience a completely overhauled visual system where every achievement rarity features unique colors, borders, and animated auras.'
    ]
  },
  {
    version: '1.11',
    label: 'The Festival Update',
    notes: [
      'Player Festivals: Eight globally-triggered gameplay events now activate based on emergent player milestones including win streaks, loss streaks, high multipliers, and Chrono-Lap completions. One festival can be active at a time with a 2-minute cooldown between activations.',
      'Festival Effects: Each festival applies a unique modifier for all active players. Effects range from guaranteed win echoes (Ghost), forced bonus floors (Resonance), streak protection (Fever), a 2x global multiplier (Surge), and forced win correction on 4-loss streaks (Sanguine).',
      'Festival UI System: Active festivals theme the full interface with colored silk backgrounds and ember particles. A countdown ticker, persistent effect scroll bar, and result animation badge communicate the active state throughout the duration.',
      'Autonomous Oracle Festivals: Arkalon system triggers weighted random festivals every 7 to 10 minutes when no player festival has occurred in the last 4 minutes and no cooldown is active. Frequency is weighted by economy impact, with Resonance and Spark firing most often and Surge and Sanguine kept deliberately rare.',
      'Ghost Echo Animation: Ghost Festival wins display a ghostly echo value drifting upward from the result number after it finishes counting, representing the 20% signal echo applied to the final payout.',
      'Spark Streak Bonus: Players who trigger Spark by completing 2 consecutive Flash Events receive a guaranteed bonus roll on their next 3 predictions in addition to the global Flash Event synchronization.',
      "Oracle Ticker Broadcast: All festival activations broadcast a styled message to all connected players. Player-triggered festivals show the initiating player's name. Oracle-triggered demos display procedurally generated system instability messages."
    ]
  },
  {
    version: '1.10',
    label: 'The Idle Update',
    notes: [
      'Idle Auto-Bet: After reaching the Ascension threshold or starting Lap 1, two tick boxes unlock above every live match card. Ticking Auto-Bet Left or Right instructs the system to place your current stake automatically on every incoming match until manually toggled off or switched.',
      'Server-Authoritative Eligibility: The idle unlock state is validated against the database on load, not localStorage. The controls cannot be enabled through browser tooling before the threshold is reached.',
      'Race Condition Guard: A processing lock and 400ms execution buffer prevent duplicate submissions on the same match ID. Rapid SSE events cannot stack overlapping requests.',
      'Page Visibility Lifecycle: Auto-betting halts immediately when the tab is backgrounded or hidden and resumes cleanly on return with no queued backlog.',
      'Contextual Onboarding: The unlock notification surfaces automatically after the Ascension modal resolves and persists until the player either interacts with the tick boxes or manually dismisses it. Both tick boxes pulse with Arkalon glow effect during the active notification window.'
    ]
  },
  {
    version: '1.9',
    label: 'The Ascension Update',
    notes: [
      'Ascension Crossroads: Reaching 999 Octovigintillion unlocks a choice between The Chrono Lap (Reset for Prestige) or the Infinite Path (Raw Accumulation).',
      'Efficiency Metrics: Introduced Laps and "Fastest Lap" tracking. Speedrun performance is now measured by the number of bets taken per reset cycle.',
      'Competitive Brackets: Deployed dedicated leaderboards for Total Laps and Speedrun efficiency to track the league’s most skilled predictors.',
      'Interface Refinement: Developed a decision portal featuring celestial silk backgrounds and dynamic environmental particle effects.',
      'Bet History Overhaul: Redesigned history cards with centered matchups, detached +/- signs, and solid glass containers for improved legibility.',
      'Visual Persistence: Earned point-tier stylings remain permanently accessible in user profiles, ensuring visual progression is preserved across resets.'
    ]
  },
  {
    version: '1.8',
    label: 'Daily Oracle & Visual Customization',
    notes: [
      'Daily Oracle Prophecy: Introduced a server-side AI analyst providing one guaranteed winning prediction per day, resetting at midnight UTC.',
      'Infrastructure Integrity: Prophecy usage is verified server-side via database tracking, ensuring one-time daily usage is enforced regardless of browser state.',
      'Oracle Visualization: High-priority recommendations are now signaled by a distinctive purple pulse animation on the active prediction card.',
      'Visual Tier Selection: Users can now pin their preferred point styling from 32 unlocked tiers, ranging from Millions to Octovigintillion.',
      'Adaptive Styling: Implemented an Auto-Style toggle that dynamically updates your interface aesthetic as new all-time peak thresholds are reached.',
      'Persistent Achievement Tracking: Deployed permanent peak tracking as the authoritative source for cosmetic unlocks, unaffected by daily or weekly cycles.'
    ]
  },
  {
    version: '1.7',
    label: 'Observability and Feedback Portal',
    notes: [
      'Engine Stability: Deployed real-time crash monitoring to ensure win streaks are never interrupted by technical failures.',
      'Feedback Portal: Report bugs or suggestions directly from the game. Reports now automatically include game state for faster resolution.',
      'Session Persistence: Improved connection health monitoring for the live match stream, reducing downtime during high-volume periods.',
      'Instant Alerts: Developer notification systems implemented for critical issues, allowing for rapid hotfixes.',
      'Spam Protection: Implemented a security layer to protect the integrity of the feedback pipeline and leaderboard stats.'
    ]
  },
  {
    version: '1.6',
    label: 'Flash Event: Hellfire',
    notes: [
      'The Season 1 Finale: A high-intensity state that transforms the arena into a heat-drenched crimson landscape.',
      'Effect: Guaranteed wins with a massive 5x win multiplier active for the duration.',
      'Visual Overhaul: Standard effects replaced with rising flame columns, flying embers, and persistent heat shimmer.',
      'Audio Integration: Fire audio feedback reinforces high-pressure prediction outcomes.',
      'Prestige Tiers: Added Octovigintillion (Lava) and Septenvigintillion (Molten) display styles.'
    ]
  },
  {
    version: '1.5',
    label: 'Flash Event: Luck in the Card',
    notes: [
      'High-Roller Theme: A premium event styled in rich gold and amber tones for the league’s most successful players.',
      'Effect: Guaranteed wins plus a guaranteed Legendary Bonus (10x reward) on every match.',
      'Jackpot Visuals: Win confetti replaced with cascading card suits, gold particle bursts, and shimmer trails.',
      'Prestige Tiers: Added Sexvigintillion (Jackpot) with orbiting dice and Quinvigintillion (Holographic) with rainbow gradients.'
    ]
  },
  {
    version: '1.4',
    label: 'Flash Event: Electric Surge',
    notes: [
      'Digital Storm Aesthetic: A volatile energy theme featuring neon violet and electric purple interface shifts.',
      'Effect: Guaranteed wins with a 5x win multiplier active for the duration of the event.',
      'Dynamic Rain: Standard win confetti replaced with high-speed electric static rain and lightning audio feedback.',
      'Prestige Tiers: Added Quattuorvigintillion (Supercell) with fractal lightning and Trevigintillion (Charged) with neon flickers.'
    ]
  },
  {
    version: '1.3',
    label: "Flash Event: Moon's Blessing",
    notes: [
      'Flash Event System: Introduced live modifier system with a 5% trigger chance, active for 3 predictions.',
      'Moon’s Blessing: A serene event that wraps the arena in cool blue tones and moonlight aesthetics.',
      'Celestial Tiers: Added Duovigintillion (Eclipse) with lunar surface textures and Unvigintillion (Moonlit) with navy-to-white sweeps.'
    ]
  },
  {
    version: '1.2',
    label: 'Fever Time: Win Streak Multipliers',
    notes: [
      'Streak Escalation: Chain consecutive wins to activate escalating rewards at 3 wins (3x), 4 wins (6x), and 5 wins (10x).',
      'Ceiling Persistence: The 10x multiplier remains active until the current win streak is broken.',
      'Visual Momentum: The interface color shifts in real-time from calm greens to intense reds as momentum builds.',
      'Persistent Records: Longest Win Streak is now a permanent statistic tracked in global player profiles.'
    ]
  },
  {
    version: '1.1',
    label: 'Social Profiles and Identity',
    notes: [
      'Global Profiles: Every user now has a unique, shareable URL displaying bet history, biggest wins, and performance stats.',
      'Competitive Inspecting: View detailed performance data and historical trends for any player on the leaderboard.',
      'LinkedIn Integration: Option to link professional profiles to display a verified badge next to player identities.',
      'Identity Diversity: Expanded the random identity generator for increased variety in player names.'
    ]
  },
  {
    version: '1.0',
    label: 'League Launch',
    notes: [
      'Arkalon: Introduced an AI-powered match analyst for real-time match analysis and player performance insights.',
      'Zero-Friction Identity: Start with 200,000 points instantly with no registration or login required.',
      'Live Match System: Introduced a fast-paced prediction experience with matches resolving every 5 seconds.',
      'Infinite Progression: Introduced an expandable point progression system reaching into the Vigintillions and beyond.',
      'Dynamic Economy: Added win and loss multipliers alongside a tiered bonus system spanning Common to Legendary rewards.',
      'Pity Mechanic: Added a protection system guaranteeing a bonus event trigger at least once every 4 predictions.',
      'Global Rankings: Added Daily, Weekly, and All-Time competitive leaderboards for tracking player performance.'
    ]
  }
]

export const LATEST_UPDATE = UPDATES[0]
export const CURRENT_VERSION = UPDATES[0].version
