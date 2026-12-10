# Changelog

All notable changes to the platform will be documented in this file.

## [4.5] - The Friends Update

### Added

* **Shared Arkalon Friend List:** Integrated the shared `@alexdegerman/arkalonfriends` 0.3.3 package, adding the friends drawer with friend list, requests, blocked list, private notes, presence, and friends-only chat. All friend data and rules live on the Arkalon Network hub, and RPS League stores nothing friend-related.
* **Backend Friends Proxy:** Added an Express `/api/social/:action` route that maps a fixed set of 16 friend actions onto the hub's internal friend and message routes. Identity and app fields are always set server-side, the frontend holds no secrets, and hub authentication failures surface as 502 so they are never mistaken for a signed-out player.
* **Verified Sessions:** Friend actions resolve the player from the `arkalon_core_id` and `arkalon_session` cookie pair verified against the hub, with a 60-second bounded in-memory cache and rolling cookie renewal on every fresh check.
* **Presence Reporting:** RPS League reports presence under the `rps` app slug, so friends see which app a player is in and RPS League appears in mutual app badges.
* **More Menu Entry:** Friends opens from the first row of the More menu, with a combined pending request and unread message badge on the More button.
* **Light Token Bridge:** Mapped the package theme tokens onto the light game palette in `globals.css`.

## [4.4] - The Automatic Relic Loadouts Update

### Added

* **Three Specialized Relic Categories:** Partitioned all 44 relics across the simulation into three dedicated gameplay types: Prediction, World Boss, and Neon Paradise. Prediction contains core match modifiers and the Neon Keycard spawn relic, World Boss houses encounter damage and chest modifiers, and Neon Paradise encompasses stage-family weights, payout multipliers, and floor cushions.
* **Dedicated Three-Preset Loadouts:** Introduced independent three-slot loadout presets for Prediction, World Boss, and Neon Paradise, empowering players to maintain specialized relic builds for every activity without manual gear conflicts.
* **Automatic Mode-Driven Loadout Swapping:** Added seamless runtime loadout transitions that automatically equip your World Boss preset when entering raid combat and your Neon Paradise preset upon entering a bonus minigame, immediately restoring your Prediction preset once the mode concludes.
* **Tabbed Relic Vault Interface:** Overhauled the Relic Locker UI with three top-level preset tabs (Prediction, World Boss, and Neon Paradise). Each tab displays its preset's equipped slots at the top and cleanly filters the catalog below to show only unequipped relics belonging to that specific mode.
* **Profile and Drop Routing Integration:** Enhanced the discovery flow so newly uncovered relics route directly into their corresponding preset slots on equip, and updated player profiles with preset selectors to inspect and manage all three loadout configurations.

## [4.3] - The Neon Paradise Relics Update

### Added

* **Ten Dedicated Neon Paradise Relics:** Added ten new relics to the standard prediction drop pool spanning Common through Mythical rarities, introducing specialized build paths for bonus stage frequency, minigame targeting, payout scaling, and floor protection.
* **Additive Reward Multipliers:** Introduced four stacking point bonus relics: Neon Chip (+10%), Neon Ledger (+20%), High-Roller Marker (+35%), and Paradise Vault (+50%) that combine additively to amplify final Neon Paradise rewards.
* **Stage-Family Selection Biases:** Added three Common stage-bias relics: Gilded Token (Vaults & Cards), Cybernetic Eye (Arcade & Reflex), and Prism Dice (Gamble & Spin) each granting +300% selection weight to focus on specific minigame groups without diluting the loot pool.
* **Floor Insurance & Trigger Boosting:** Added the Gilded Cushion (Epic) to elevate the guaranteed minimum bonus payout floor from 2x to 3x last bet, alongside the Neon Keycard (Rare) to boost bonus stage appearance rates by +35%.
* **Heart of the Strip & Rainbow Slam:** Introduced an apex Mythical relic granting a 25% chance to duplicate 10x maximum clears into a 20x payout, paired with an animated rainbow x2 slam, subtle screen shake, custom audio sequence (slam, cascade, and fanfare), and exit button protection while animating.
* **Paradise Grand Slam Achievement:** Added a new Mythical achievement (`SLAM`) awarded for achieving the 10x maximum payout across all nine Neon Paradise bonus stages, featuring live progression tracking in the Achievement Codex.

## [4.2] - The Accelerated Event Cycle Update

### Changed

* **Faster World Boss Rotation:** Reduced World Boss cooldowns from 10-12 minutes to 4-6 minutes, shortened encounters from 60 seconds to 30 seconds, and reduced quiet periods to keep boss raids appearing more frequently.
* **World Boss Balance Adjustments:** Reduced starting boss HP from 4 to 2, lowered player HP contributions, and adjusted DIVN achievement timing to match the faster 30-second encounters.
* **Increased Global Event Frequency:** Reduced Global Event cooldowns from 10-12 minutes to 4-6 minutes and shortened transition periods, creating a more consistent flow of world events.
* **Festival Acceleration:** Reduced Festival vault duration, buff durations, cooldown lockouts, and demo festival timing to allow festivals to appear and rotate faster.
* ***More Frequent Flash Events:** Increased Flash Event trigger chance from 5% to 9%, reducing average downtime between surprise events.
* **Neon Paradise Availability Boost:** Increased Neon Paradise trigger chance from 5% to 8% to compensate for shorter event-free windows and maintain accessibility during the faster event cycle.


## [4.1] - The Adaptive Background Music Update

### Added

* **Adaptive Background Music:** Added eight BGM tracks with three rotating Base Ambient tracks and five context-aware tracks that dynamically crossfade based on the active game state: Flash Event, Global Event, Festival, World Boss, and Neon Paradise.
* **Background Music Volume Control:** Added a dedicated BGM volume control to the sound settings, allowing players to adjust music independently from other audio.
* **Keyboard Prediction Shortcuts:** Added optional keyboard shortcuts for placing predictions without mouse or touch input: **A / ← / 1** for the left pick and **D / → / 2** for the right pick.

## [4.0] - Neon Paradise

### Added

* **Neon Paradise Bonus System:** Introduced a new bonus-stage system containing nine interactive experiences that activate during eligible manual prediction sessions. Neon Paradise has a combined 8% trigger chance per eligible resolved prediction, with all nine stages having equal selection probability.
  * **Treasure Vault:** Choose one of three pre-generated reward chests, with the selected chest opening first before the remaining rewards are revealed.
  * **Double Down:** Climb a multiplier ladder from a guaranteed 2× payout toward a maximum 10× reward by choosing whether to secure or continue.
  * **Wild Prediction:** Reveal three sequential cards, with each result contributing to the final multiplier.
  * **Surge Frenzy:** Survive a five-second energy-node sequence by tapping every active node before it expires, with rewards scaling up to 10×.
  * **Rainbow Rush:** Complete three server-generated spectrum spins, with each result contributing to the final reward.
  * **Sniper Challenge:** Time a shot against a moving reticle, with accuracy determining the resulting multiplier.
  * **Arkalon Vision:** Reproduce sequences of Arkalon glyphs through a timed 16-glyph input interface.
  * **Crystal Mine:** Use five mining charges across a 5×5 excavation grid to uncover hidden crystal deposits and determine the final multiplier.
  * **King's Vault:** Select from five royal chests containing exactly one reward of every available tier.
* **Neon Paradise Trigger Rules:** Bonus stages activate only during active manual prediction sessions. They are disabled during auto-betting, minimized application states, and AFK periods. Bonus stages cannot overlap with Flash Events, Global Events, Festivals, or World Boss encounters.
* **Neon Paradise Payout System:** All bonus stages use the last recorded bet as their reward basis. Every stage guarantees a minimum payout of +2× the last bet, with rewards scaling up to a maximum of 10×. Bonus rewards are added directly to the player's existing balance and cannot reduce the existing balance.
* **Neon Paradise Entry Experience:** Added a unified transition from prediction results into the bonus experience, including the persistent NEON PARADISE banner, Arkalon voice announcement, Arkalon ticker message, stage-specific presentation, dedicated audio, and shared final payout presentation.
* **Nine New Bonus Stage Experiences:** Added nine distinct gameplay formats spanning reward selection, multiplier decisions, card reveals, survival tapping, spectrum spins, timing, memory, excavation, and chest selection.
* **Stage-Specific Audio and Visual Systems:** Each Neon Paradise stage introduces its own visual language, animations, effects, interaction feedback, reward cues, and Arkalon announcement while remaining part of the shared Neon Paradise presentation.
* **Session Persistence:** Active Neon Paradise sessions are persisted server-side, allowing a player to resume from the last confirmed state after reconnecting.
* **Navigation Lockout:** Standard and external navigation are blocked while a Neon Paradise session is active to preserve gameplay continuity.
* **Nine New Themed Number Tiers:** Extends the point progression system from Quattuorquadragintillion through Trequinquagintillion with nine new tiers featuring dedicated visual treatments ranging from mechanical vault and split-risk designs to spectral, tactical, cipher, crystalline, and royal treasure presentations.
* **Ascension Expansion:** Raised the Ascension threshold from `999 × 10^111` to `999 × 10^162` to accommodate the nine new Neon Paradise number tiers and extend endgame progression.
* **18 New Neon Paradise Achievements:** Added 18 achievements covering Neon Paradise progression, individual minigame challenges, maximum rewards, and completion milestones across all nine bonus stages.

### System Integration

* Neon Paradise stages are isolated from other major event systems and cannot activate while a conflicting event is active.
* Only one bonus stage can be active for a player at any time.
* Reward outcomes, progression, and gameplay-critical state remain server-authoritative.
* The standard prediction interface resumes after the bonus stage completes.

## [3.0] - World Boss Encounters

### Added

* **World Boss System:** Introduced server-wide cooperative raid encounters that replace the standard prediction arena on a 4 to 6-minute cycle. Four bosses rotate through the schedule, each rendered and animated entirely in CSS with a full animation lifecycle covering assembly, idle breathing, hit reaction, pain, and death states, accompanied by unique sound effects for spawning, attacks, taking damage, and defeat:
  * **Hexurion:** A three-layered hexagonal prism core with a rotating outer shell and a glowing central dot.
  * **Orphion:** Three concentric rings orbiting in alternating directions around a pulsing purple core.
  * **Fracturon:** A 7x7 rhombic cell grid clipped into a diamond shape with a digital heartbeat idle state.
  * **Apexion:** A vertically breathing pyramid casting an expanding ground shadow synchronized to its idle cycle.
* **Collective HP Mechanic:** Boss HP scales dynamically with participant count based on join timing. Early participants contribute up to 2 HP per player to the shared pool. Winning predictions deal damage. Missing predictions are blocked. All encounters run on a 30-second timer.
* **Chest Reward System:** Encounter outcome determines base chest rarity across six tiers:
  * **Common:** Less than 25% HP depleted on retreat.
  * **Rare:** 25% or more HP depleted on retreat.
  * **Epic:** 50% or more HP depleted on retreat.
  * **Legendary:** 75% or more HP depleted on retreat.
  * **Mythical:** Boss fully defeated.
  * **Rainbow:** Requires Prism Key relic combined with a successful upgrade roll.
  * All point rewards are calculated as a percentage of the player's current balance, scaling from 0.5x at Common to 7.5x at Rainbow.
* **World Boss Relics:** Added 14 new boss-exclusive relics that drop only from chest rewards and never from standard predictions. Relics are organized across three categories: flat point bonus multipliers, chest upgrade chance modifiers, and relic appearance chance boosters. Mythical-tier relics Twin Fortune and Prism Key introduce chest duplication and Rainbow tier access respectively.
* **Three-Slot Relic System:** Expanded the relic loadout from a single equipped slot to three simultaneous active relics. All three slots contribute passively during encounters. Relic swapping is locked while a World Boss encounter is active.
* **Themed Animated Number Tiers:** Integrated eight new high-end animated number styles aligned with the World Boss themes, arranged in descending order from highest threshold:
  * **Obsidian Apex (Quattuorquadragintillion - Qqg - 10^135):** Basalt-obsidian typography transitioning into molten gold with unstable violet energy surges, crowned by a floating faceted crystal suspended above a pulsing energy platform.
  * **Holographic Monolith (Tresquadragintillion - Tqg - 10^132):** Amethyst-and-silver typography animated by chromatic holographic sweeps, backed by a breathing pyramid core, scrolling matrix grid, and rotating radar field.
  * **Spectrum Corruption (Duoquadragintillion - Dqg - 10^129):** Radiant amber typography surrounded by severe digital corruption effects, layered with cyan and magenta ghost copies that jitter independently under constant signal interference.
  * **Prism Scanner (Unquadragintillion - Uqg - 10^126):** Polished copper-gold typography illuminated by a sweeping laser scan across a pulsing rhombus grid, recreating the look of a high-fidelity digital scanning interface.
  * **Event Horizon (Quadragintillion - Qag - 10^123):** Brilliant emerald typography surrounded by layered concentric accretion disks rotating at non-harmonic speeds, simulating a hyper-velocity cosmic event horizon.
  * **Singularity Orbit (Novemtrigintillion - Ntg - 10^120):** Emerald-and-mint typography wrapped in dual counter-rotating orbital halos, creating the illusion of a compact artificial singularity.
  * **Hard-Light Breach (Octotrigintillion - Otg - 10^117):** Electric indigo typography surrounding a blazing cyan core, accompanied by a rotating hexagonal light portal and continuously shattering energy barriers.
  * **Reinforced Lattice (Septentrigintillion - Stg - 10^114):** Amethyst-silver typography framed by a pristine white-lavender outline, backed by a breathing isometric hexagonal lattice and a slowly rotating crystalline prism core.
* **Twenty New Achievements:** Expanded the achievement system with World Boss participation milestones, per-boss kill mastery tracks requiring 50 defeats of each individual boss, a five-tier chest opening progression chain, five high-difficulty meta achievements tied to rare encounter conditions including final strike, perfect assault, lucky shot, clutch victory, and divine intervention, and World Purifier, a Rainbow-tier achievement requiring completion of all four boss mastery tracks.
* **System Coordination:** Active World Boss encounters pause Festival and Global Event timers for the duration of the encounter. Both systems resume with their remaining time intact after the encounter resolves, preventing lost progress from system overlap.
* **Global Event Pacing:** Shortened the warning, active, and cooldown phases of Global Events to create a faster gameplay cadence. Events now trigger more frequently with reduced downtime between encounters while maintaining the existing event rotation and reward structure.
* **Real-Time Damage Leaderboard:** Added a live top-3 damage ranking rendered inside the arena UI during encounters, displaying each player's percentage contribution relative to total boss HP.
* **Ascension Threshold Expansion:** Raised the ascension threshold from `999 × 10^111` to `999 × 10^135` to accommodate the eight new number tiers added in this update.

## [2.3] - The Animated RPS Matches Update

### Added

* **Animated RPS Matches:** Pending match cards now animate during the final second before results are revealed.
* **Match Clash Sequence:** Move icons shake, cycle through random moves, then slide together for a center clash before revealing the final outcome.
* **Polished Result Reveal:** Added an impact flash, winner glow, and loser dim effects for a more satisfying match resolution.
* **Active Match Card Redesign:** Updated the active match card to better accommodate the new animated reveal while preserving a clean, compact layout.

## [2.2] - The Live Activity & Quality of Life Update

### Added

* **Priority-Aware Live Activity Feed:** Upgraded the footer activity feed from displaying only prediction results into a full real-time event stream. The feed now surfaces player milestones, relic discoveries, achievement unlocks, streak milestones, prediction results, and simulated background activity through a priority-based queue.
* **Automatic Achievement Badge Equipping:** Added a new setting to automatically equip a player's highest rarity achievement badges. The feature is enabled by default and can be toggled on or off at any time.

### Changed

* **Cosmic Alignment Rarity:** Adjusted the Cosmic Alignment achievement from Mythical to Epic rarity to better reflect its intended difficulty.
* **Fever Festival Trigger Limits:** Restricted Fever Festival to trigger only once per win streak cycle.
* **Achievement Badge Tooltips:** Updated achievement badge tooltips to display the achievement requirement instead of just the name.
* **Fever Mode Visuals:** Improved the appearance of Fever Mode mode buttons.
* **Arkalon Knowledge Base:** Expanded and refined Arkalon's gameplay knowledge for more accurate and consistent answers.

### Fixed

* **Profile Badge Display:** Fixed an issue where equipped achievement badges were not shown when viewing another player's profile.
* **Leaderboard Layout:** Fixed a layout issue caused by Mythical achievement badges affecting leaderboard row alignment.

## [2.1] - Arkalon & Game Systems Guide

### Added

* **Cognitive Knowledge Base Integration:** Upgraded the Gemini AI engine from a pure match analyst into a comprehensive game systems guide. Injected high-density, structured XML-tagged references (covering relics, global and flash events, Chrono-Lap prestige, achievements, user controls, and FAQs) into the RAG context window [1.1.4].
* **Dynamic Sentence-Slicing Protocol:** Implemented a source-aware backend parsing engine that dynamically adjusts response limits based on query intent. Standard match telemetry, statistics, and trends are hard-capped at 2 sentences, while complex game knowledge explanations are programmatically allowed up to 3 sentences to prevent information loss.
* **Programmatic Source Badging:** Integrated the `[SOURCE: game_knowledge]` tag into the frontend routing. Successfully mapped this tag to a custom emerald theme badge (`bg-emerald-50 text-emerald-600 border-emerald-200`) to differentiate system rules from telemetry-driven match history.
* **Consultation Suggestions:** Replaced some match analysis suggestions with new gameplay questions to help users query the updated knowledge base.

### Changed

* **Arkalon Voice and Persona Alignment:** Re-tuned the consult engine's system prompt instructions to align its personality with the ominous, clinical, and decayed cybernetic mainframe persona used during live Global Event notification rollouts and Player Festival verbal announcements.
* **Server-Synced Prophecies:** Adjusted the daily Arkalon prediction state check to enforce database validation, preventing local storage manipulation or profile cache bypasses.

## [2.0] - Global Events & Elemental Tiers

### Added

* **Global Event Orchestrator:** Implemented a backend-driven event system synchronized across all connected players via Server-Sent Events (SSE). Events transition through a three-phase lifecycle:
  * **Event Cooldown:** A 4 to 6-minute randomized interval between active events.
  * **Warning Phase:** A 30-second period featuring server-wide telemetry warning broadcasts, interface countdown timers, and custom Arkalon warning vocalizations.
  * **Active Phase:** A 60-second blitz window applying real-time gameplay modifiers, card visual transformations, dynamic CSS interface shaders, and live marquee telemetry.
* **Elemental Gameplay Modifiers:** Added four unique global event states with weighted selection distribution:
  * **Tidal Surge (30% weight):** Activates the *Win Echo Protocol*, awarding an additional +20% signal payout echo to successful predictions.
  * **Cyclone Blitz (25% weight):** Activates the *Streak Turbocurrent*, incrementing win streaks by +2 instead of +1 on successful predictions.
  * **Solar Flare (20% weight):** All wins gain a 2.0x payout multiplier while active.
  * **Mirage Cataclysm (20% weight):** Activates the *Variable Echo Field*, granting winning predictions a randomized phantom payout between 15% and 50%.
* **Themed Animated Number Tiers:** Integrated eight high-end animated number styles aligned with the global event themes, arranged here in descending order from highest threshold:
  * **Phantasm Core (Sextrigintillion - Str - 10^111):** Smoked amethyst typography under a royal crown with gold-purple shimmers and concentric shockwaves.
  * **Dune Illusion (Quintrigintillion - Qntr - 10^108):** Neon-gold typography with diagonal wind ripples, unstable mirage shadows, and sandstorm blasts.
  * **Zenith Supernova (Quattuortrigintillion - Qtr - 10^105):** Star-white and lavender gradients pulsing beneath rotating lens flares and glowing plasma sparks.
  * **Solar Prominence (Trestrigintillion - Ttr - 10^102):** Golden plasma typography under a descending volumetric light cone feeding a five-peak animated solar crown.
  * **Razor Tempest (Duotrigintillion - Dtr - 10^99):** Slate-and-emerald chrome typography with a static 3D shadow, serrated green mechanical tracks, needle-thin vertical sparks, and slowly bobbing spiky icons.
  * **Gale-Force Aero (Untrigintillion - Utr - 10^96):** Liquid platinum-silver text with trailing smoked-slate wind plumes, a seamless horizontal parallax stream of wind threads, and tiny silver condensation droplets.
  * **Leviathan Maelstrom (Trigintillion - Trg - 10^93):** Teal and emerald flowing gradients beneath animated cyan currents, featuring a water vortex and wave motion with white foam.
  * **Abyssal Trench (Novemvigintillion - Nvg - 10^90):** Deep midnight-blue typography with neon cyan outlines, sapphire glow effects, a pulsing aura, and falling sapphire spores.
* **Expanded Progression:** Added 36 new achievements dedicated to long-term progression, statistics tracking, and element-specific badge collections.
* **Dynamic CSS Shaders:** Themed tickers, visual card overrides, and full-viewport CSS visual modifications adapt instantly to reflect the active event.

## [1.15] - Arkalon Voice System
 
### Added
 
* **Arkalon TTS:** The Daily Arkalon Prophecy and all Festival activations now speak aloud using the browser-native Web Speech API. No external API, no audio files, zero server cost.
* **Mythical Cadence Engine:** Speech is transformed before delivery. Short messages receive a pause after every word. Longer prophecies pause at punctuation boundaries. Combined with pitch 0.25 and rate 0.75, the voice presents as a system entity rather than a human assistant.
* **Voice Priming:** Voice loading is handled at app mount via Header initialization and re-fetched at speak time to prevent Chrome's async voice load from producing silence on first trigger.
* **Independent Volume Controls:** Arkalon Voice has its own volume slider in the audio controls popover, fully separate from sound effects volume. Both settings persist across sessions via localStorage.
* **Audio Controls Popover:** The mute button is replaced by an audio controls button that opens a popover with Sound FX toggle and volume slider on top, Arkalon Voice toggle and volume slider below. All four controls are independent.
* **Festival Speech Payload:** Backend festival broadcasts now include a dedicated speech field built by `buildFestivalSpeech()` alongside the existing display message. Festival type, trigger context, and lap count each produce a distinct short-form line optimized for low-pitch delivery.
* **Arkalon Voice on by default:** New users arrive with Arkalon Voice enabled. The setting can be disabled at any time from the audio controls popover.

## [1.14] - Recovery Code Onboarding

### Added

* **Recovery Code Tutorial:** First-time visits to the Profile page now trigger a guided onboarding experience focused on account recovery. The tutorial automatically navigates players to the Recovery section, dims surrounding content, and explains the importance of securely saving recovery credentials before leaving the page.
* **Cross-Device Tutorial Persistence:** Tutorial completion is now stored server-side and synchronized at the account level. Once completed, the onboarding flow will never reappear, regardless of browser, platform, or device.
* **Dynamic Spotlight System:** Introduction of a precision spotlight architecture that performs live DOM measurements to accurately frame the Recovery section. Positioning is continuously recalculated during automated scrolling to maintain visual alignment throughout the tutorial sequence.
* **Scroll State Restoration:** The onboarding system now preserves the player's original page position before navigation. Upon dismissal, the interface seamlessly returns to the exact location the player was viewing prior to the tutorial.


## [1.13] - The Relic Protocol

### Added
- **The Reliquary System:** A permanent equipment layer for account-wide progression modifiers. Predictors collect and socket artifacts across Rare, Legendary, and Mythical tiers to fundamentally alter gameplay and event outcomes.
- **Anti-Swap Architecture:** Integration of "Socket Commitment" logic to ensure strategic integrity. "Trigger Snapshots" lock event bonuses at the moment of activation, while "Socket-Locked Progress" ensures charge-based counters only advance while the specific Relic is active.
- **Blueprint UI & Drawer:** A high-fidelity, slide-up panel for rapid Relic management. This interface utilizes a technical "schematic" design language, optimized for mobile-first navigation and seamless swapping between matches.
- **"Multiplier Slam" VFX:** High-impact animations for specific Relic-influenced multiplier payouts. When an equipped item provides an additional multiplier, the result screen triggers a physics-based "Slam" effect with rarity-specific particle bursts.
- **Socket Header Integration:** A persistent "Socket" display in the primary game header. This visual indicator features rarity-specific border glows and bloom effects, providing a global view of the active Relic and its current status.
- **Chrono-Lap Drop Scaling:** A permanent synergy between Relic discovery and Ascension. Every completed **Chrono-Lap** provides a stacking increase to the base drop rates of all Relic Blueprints, rewarding long-term specialization.
- **Live Progress Telemetry:** Real-time UI feedback for charge-based Relics. Items like the *Logic Gate* or *Kinetic Capacitor* display persistent progress bars directly on their icons to show exact proximity to the next trigger.
- **Discovery Protocol:** A "Discovery equals Ownership" rule for all Relic drops. Once a Blueprint is found, it is added to a permanent account library with no expiration, allowing for the build-out of a complete strategic collection.

## [1.12] - The Achievement Update

### Added
- **Global Achievement Codex:** A massive expansion featuring over 70 unique achievements categorized into 12 distinct tracks, including Combat, Momentum, Dimensional Scale, and dedicated tracks for every Flash Event theme.
- **Dynamic Badge Progression:** Badges now feature a tiered hierarchy from Common to Mythical. Earning a higher-tier achievement automatically upgrades your previous badge, ensuring your profile always showcases your peak performance.
- **Showcase Selection:** Users can now select up to 5 earned badges to display on their public identity. This selection is mirrored on the global leaderboard, allowing players to curate their most prestigious accomplishments.
- **Live Progress Telemetry:** All unearned achievements now feature a "Goal Progress" tracker. Countable objectives (such as total wins or festival participation) display real-time numerical progress bars, while milestones provide clear binary requirements.
- **Horizontal Category Navigation:** The achievement interface has been redesigned with a mobile-first horizontal scroll ribbon. This allows for rapid jumping between progression tracks like "Multiplier Madness" or "The Reliquary" without vertical fatigue.
- **Achievements Leaderboard:** A new global ranking system that tracks the total collection size of every predictor. Collection counts are cached for instant standings updates, allowing you to see where you rank among the world's top collectors.
- **Rarity Visual System:** Achievement cards and badges are now styled by rarity. Mythical achievements feature distinct red auras and animations, while the ultra-rare Rainbow rarity provides a unique "Oil Slick" visual effect reserved for seasonal peaks.
- **Social Badge Integration:** The LinkedIn profile badge has been integrated into the identity system, allowing it to be toggled on as a dedicated social slot that counts toward your total badge display limit.

## [1.11] - The Festival Update

### Added

- **Player Festival system:** Added eight globally-triggered gameplay festivals activated through emergent player behavior including win streaks, loss streaks, high multipliers, Flash Event chains, and Chrono-Lap completions. Only one festival can remain active at a time with a global 2-minute cooldown between activations.
- **Global gameplay modifiers:** Each festival applies a unique live modifier affecting all active players. Effects include payout echoes, streak protection, forced bonus floors, relic amplification, global multipliers, and loss correction systems.
- **Festival interface theming:** Active festivals dynamically transform the full interface using silk-patterned backgrounds, ember particles, themed overlays, countdown timers, persistent effect tickers, and animated result badges.
- **Autonomous Arkalon Festival engine:** Added Arkalon-triggered weighted festival activations occurring every 18 to 24 minutes when no recent player festival or cooldown is active. Trigger frequency is weighted by economy impact to preserve progression stability.
- **Ghost Echo payout animation:** During Ghost Festival, payouts generate a secondary spectral value animation drifting upward from the final result total, representing the 20 percent signal echo bonus.
- **Spark streak synchronization bonus:** Completing two consecutive Flash Events now activates Spark Festival, granting guaranteed bonus rolls on the player's next three predictions.
- **Global ticker broadcast system:** All festival activations broadcast styled real-time messages to connected players. Player-triggered events display the initiating username while Arkalon activations generate procedural instability warnings and system alerts.

## [1.10] - The Idle Update

### Added

- **Idle Auto-Bet system:** After reaching the Ascension threshold or starting Lap 1, two toggle checkboxes unlock above every live match card. Enabling Auto-Bet Left or Auto-Bet Right automatically places your current stake on every incoming match until manually disabled or switched.
- **Server-authoritative unlock validation:** Auto-bet eligibility is validated from the database on session load, not from localStorage, preventing client-side spoofing or early unlocking.
- **Race condition protection:** Added processing lock and 400ms execution buffer to prevent duplicate submissions and overlapping bets on identical match IDs during rapid SSE updates.
- **Page visibility handling:** Auto-betting pauses instantly when the tab becomes hidden or backgrounded and resumes cleanly when the user returns, with no queued or duplicated actions.
- **Contextual onboarding system:** Unlock notification appears automatically after Ascension modal completion and remains active until user interaction or dismissal. During this state, both auto-bet toggles pulse with Arkalon glow highlighting.

## [1.9] - The Ascension Update

### Added

- **Launched endgame progression logic:** Introduced "Ascension" milestones where users reaching 999 Octovigintillion choose between a **Chrono Lap** (system reset for prestige) or the **Infinite Path** (continued accumulation).
- **Built efficiency analytics:** Added "Fastest Lap" tracking to measure user performance and transaction speed per reset cycle.
- **Deployed competitive brackets:** Added dedicated leaderboards for Total Laps and Speedrun efficiency to rank the most consistent predictors.
- **Developed a dynamic decision portal:** Built a high-fidelity interface for prestige milestones featuring celestial backgrounds and particle systems.
- **Refined history components:** Redesigned data cards with centered layouts and high-contrast containers for better readability during rapid play.
- **Integrated visual persistence:** Added a styling layer that preserves unlocked tier aesthetics across system resets.

## [1.8] - Daily Arkalon Prophecy & Customization

### Added

- **Launched automated AI predictions:** Integrated a daily "Arkalon" service providing one high-confidence prediction every 24 hours (resetting at 00:00 UTC).
- **Integrated server-side verification:** Added database tracking for Arkalon usage to strictly enforce daily limits across all sessions.
- **Enabled visual tier selection:** Allowed users to manually pin preferred interface themes from 32 unlocked tiers.
- **Deployed adaptive UI scaling:** Introduced an "Auto-Style" toggle that updates the interface aesthetic as players reach new all-time peak thresholds.
- **Locked persistent peak tracking:** Established an authoritative source for cosmetic unlocks, ensuring progress remains independent of daily or weekly cycles.

## [1.7] - Platform Stability & Feedback

### Added

- **Deployed real-time monitoring:** Integrated crash tracking to protect win streaks from being interrupted by technical failures.
- **Built an integrated feedback portal:** Developed a reporting tool that automatically bundles anonymized game state data for faster bug resolution.
- **Improved match stream reliability:** Enhanced health monitoring for live feeds to reduce latency and downtime during peak traffic.
- **Integrated a security validation layer:** Added a gate for the feedback pipeline to maintain leaderboard integrity and prevent spam.

## [1.6] - Event System: Hellfire

### Added

- **Launched a high-intensity environment:** Introduced the "Hellfire" event state, featuring environment-wide crimson shaders and persistent heat shimmer while active.
- **Enabled high-yield multipliers:** Activated a global 5x win multiplier for the duration of the event to accelerate progression.
- **Deployed event-specific particle systems:** Replaced standard win effects with rising flame columns and flying embers for the duration of the state.
- **Integrated themed audio feedback:** Added unique audio triggers to reinforce high-pressure prediction outcomes during the event.
- **Added extended visual tiers:** Launched "Octovigintillion" (Lava) and "Septenvigintillion" (Molten) themes.

## [1.5] - Event System: Luck in the Card

### Added

- **Launched premium themes:** Introduced a gold and amber "High-Roller" event state for top-tier predictors.
- **Enabled guaranteed rewards:** Fixed a 10x "Legendary" reward bonus for every successful match during the event window.
- **Integrated event-specific particle systems:** Replaced standard win effects with cascading card suits and gold particle bursts while the state is active.
- **Added extended visual tiers:** Launched "Sexvigintillion" (Jackpot) and "Quinvigintillion" (Holographic) themes.

## [1.4] - Event System: Electric Surge

### Added

- **Deployed a volatile environment:** Launched "Electric Surge," featuring neon-violet interface shifts and electric purple highlights for the event duration.
- **Enabled momentum scaling:** Activated a 5x win multiplier to reward active participation during the event window.
- **Enabled event-specific particle systems:** Swapped standard win effects for high-speed electric static rain and lightning audio cues while the event is active.
- **Added extended visual tiers:** Introduced "Quattuorvigintillion" (Supercell) and "Trevigintillion" (Charged) themes.

## [1.3] - Event System: Moon's Blessing

### Added

- **Built randomized event logic:** Created a system to trigger 3-match event windows with a 5% random occurrence rate per transaction.
- **Launched a serene aesthetic:** Introduced "Moon's Blessing," a temporary low-light theme featuring cool blue tones and lunar surface textures.
- **Added event-specific particle systems:** Replaced standard win effects with moonlight-inspired gradients and navy-to-white sweeps during the event window.
- **Added extended visual tiers:** Launched "Duovigintillion" (Eclipse) and "Unvigintillion" (Moonlit) themes.

## [1.2] - Win Streak Multipliers

### Added

- **Launched tiered multipliers:** Introduced "Fever Time," applying escalating multipliers (3x, 6x, and 10x) for consecutive wins.
- **Enabled streak retention:** Updated logic so the 10x ceiling remains active until a prediction failure occurs.
- **Integrated real-time color mapping:** Programmed the interface to shift dynamically from green to red as win streaks increase.
- **Added historical metrics:** Integrated "Longest Win Streak" as a permanent metric in player metadata.

## [1.1] - Social Profiles & Identity

### Added

- **Launched public profiles:** Created unique, shareable URLs for users to showcase historical performance and statistics.
- **Enabled peer inspection:** Added the ability to view detailed trends and data for any user on the global leaderboard.
- **Integrated verified identities:** Added LinkedIn profile linking for verified player badges.
- **Expanded the identity service:** Updated the name generator to increase variety in the anonymous user pool.

## [1.0] - Platform Launch

### Added

- **Live Prediction Platform:** Launched the core Rock Paper Scissors prediction experience with matches generated every 5 seconds and a 3-second prediction window. Every match produces a decisive winner with no ties.

- **Zero-Friction Account System:** Introduced instant participation with no mandatory registration or email. A persistent anonymous identity is created automatically on first visit, with local session persistence and backend-generated recovery codes for restoring progression across devices.

- **Virtual Point Economy:** Added the core point system with dynamic prediction odds:

  * **WIN:** +100% of the predicted amount
  * **LOSE:** -50% of the predicted amount
  * **Floor:** Balance cannot fall below 100,000 points

- **Tiered Bonus System:** Added a 40% per-match chance to trigger a tiered bonus that modifies prediction payouts and losses. Bonus tiers range from Common through Mythical, with a pity system guaranteeing at least one bonus within every four matches if no bonus triggers naturally.

- **Infinite Number Scaling:** Built the economy around native `BigInt` progression, allowing point values to scale far beyond conventional numeric limits and into astronomical number tiers.

- **Global Number Formatting Engine:** Introduced a unified BigInt-first formatting system for parsing, scaling, and rendering extreme point values across the economy, leaderboards, profiles, live activity, bonuses, and tier-based visual transitions.

- **Animated Number Tier System:** Added distinct visual identities for progression tiers, with animated gradients, glow effects, and styling that evolves as players reach increasingly extreme point thresholds.

- **Competitive Analytics & Profiles:** Added public player profiles with progression, ranking, record, wealth, and performance statistics. Profiles expose historical metrics including peak balances, daily and weekly highs, total gains, total risked, biggest wins, win rate, streaks, and prediction records.

- **Global Leaderboards:** Added competitive rankings across Daily, Weekly, and All-Time periods, with player performance tracked through live point values and historical progression.

- **Live Activity Feed:** Added a real-time activity stream displaying prediction results, player milestones, relic discoveries, achievements, streak milestones, and simulated background activity through a priority-aware event queue.

- **AI Arkalon Match Analysis:** Introduced Arkalon, a Google Gemini-powered analysis engine focused on real-time match telemetry. Arkalon analyzes historical match data, move frequencies, player behavior, dominance patterns, and global trends to provide data-driven prediction analysis.

- **Curated Arkalon Analytics:** Added database-backed analytics presets covering move frequency distributions, house edge statistics, player trends, and global match activity.

- **Real-Time Match Infrastructure:** Built a high-frequency live event system capable of continuously processing and broadcasting thousands of match events per day while maintaining synchronized gameplay state across connected players.

- **Live League Insights:** Added real-time statistical telemetry including daily betting volume, net community gains, and Daily MVP updates.

### Technical Foundation

- **BigInt-Based Economy:** All core point calculations are designed around arbitrary-scale integer arithmetic to prevent precision loss as balances reach extreme values.

- **Real-Time Architecture:** Implemented live match delivery and activity synchronization through server-driven event streams.

- **Persistent Progression:** Player identity, statistics, rankings, and progression are maintained across sessions rather than being tied to a single temporary play session.

- **Continuous Production Platform:** Established the foundation for an ongoing live-service system designed around continuous monitoring, maintenance, fixes, balancing, and feature expansion.
