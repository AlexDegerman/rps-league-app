# RPS League

A live-service Rock Paper Scissors prediction arena that I designed, directed and operate solo, with LLM-generated code: a new match every 5 seconds, server-wide boss raids and events, and a virtual economy that scales into the vigintillions without losing precision.

**Play:** [https://rpsleague.fi/](https://rpsleague.fi/?utm_source=github) (free, no ads, no email or password)

<p align="center">
  <img src="./assets/rpsleaguehalfanniv.gif" width="280" alt="RPS League showcase" />
  <br />
  <em>A rapid tour of core gameplay, major systems, events, progression and high-tier visuals.</em>
  <br />
  <a href="https://www.youtube.com/shorts/-jMBO1FlPaE">Watch the full quality video</a>
</p>

## At a glance

| | |
| --- | --- |
| Role | Solo creator: design, direction, playtesting, deployment and live operations. The code is LLM generated. |
| Stack | Next.js, React, TypeScript, Tailwind CSS, Zustand, Node.js and Express, PostgreSQL 17, Server-Sent Events |
| Scale | 4M+ matches processed, 17,000+ matches per day, 10,000+ retained match records, 1,500+ legacy players migrated |
| Technical highlights | Transactional prediction resolution, BigInt economy end to end, server-scheduled real-time events over SSE, a priority-queued UI that never overlaps spectacles |
| Quality | 327 Vitest tests across backend and frontend, CI on every push, health-checked Docker deploys, Discord alerting |
| Status | Live in production since the core release, with ongoing fixes, events and features |
| AI use | Code, tests, text and graphics are LLM written, described in [How this was built](#how-this-was-built) |

---

## The game in one minute

Players bet virtual points on Rock Paper Scissors matches. A match appears every 5 seconds with a 3-second betting window, and there are no ties. A win pays +100% of the bet, a loss costs 50%, and points never drop below 100,000. A 40% chance per match adds a tiered bonus multiplier (1.5x to 7x), and win streaks stack escalating multipliers on top.

Points are purely cosmetic and hold no monetary value. The loop scales upward: at 999 Trequinquagintillion points players can Ascend into a Chrono Lap (a prestige reset with lap and speedrun leaderboards) or decline and keep pushing the all-time ranking. An idle auto-bet mode unlocks later, and it pauses when the tab is hidden.

| System | What it is | Details |
| --- | --- | --- |
| Predictions | Live matches, odds, tiered bonuses, win streaks, idle auto-bet | This README |
| Ascension | Chrono Laps, lap and speedrun leaderboards, permanent tier styling | This README |
| Relics | Permanent modifiers from a cumulative loot table with duplicate protection, five rarities, three loadouts (Prediction, World Boss, Neon Paradise) that switch automatically, 14 boss-exclusive relics | [RELICS.md](./RELICS.md) |
| World Bosses | Server-wide cooperative raids every 4 to 6 minutes that replace the arena for 30 seconds, a shared HP pool that scales with participants, six chest tiers, four bosses (Hexurion, Orphion, Fracturon, Apexion) with CSS-only animation | [WORLDBOSSES.md](./WORLDBOSSES.md) |
| Global Events | Server-synchronized events (Tidal Surge, Cyclone Blitz, Solar Flare, Mirage Cataclysm) with cooldown, warning and active phases, spoken countdown alerts and UI transformations | [GLOBALEVENTS.md](./GLOBALEVENTS.md) |
| Flash Events | 9% chance per bet to transform the next 3 predictions with theme overrides, particles, event audio and modifiers, with weighted rollout for seasonal events | [FLASHEVENTS.md](./FLASHEVENTS.md) |
| Player Festivals | Rare global events triggered by player win or loss streaks, high multipliers and Chrono-Lap completions; one at a time with a 2-minute cooldown, the trigger announced by name, and autonomous festivals when the arena is quiet | [FESTIVALS.md](./FESTIVALS.md) |
| Neon Paradise | Season 4 bonus stages: nine interactive mini-games, 8% chance per resolved manual prediction, guaranteed at least 2x the triggering bet and up to 10x | [NEONPARADISE.md](./NEONPARADISE.md) |
| Achievements | 100+ milestones with rarity-styled badges (Common to Rainbow) that upgrade automatically, a Top 5 profile showcase and an Auto-Equip mode | [ACHIEVEMENTS.md](./ACHIEVEMENTS.md) |
| Rankings and profiles | Daily, weekly and all-time boards for Players and Predictors, 16 tracked stats per profile, a match history timeline | [Gameplay and progression](#gameplay-and-progression) |

Also included: an adaptive music system with six context-aware tracks that crossfade between base ambient, Flash Event, Global Event, Festival, World Boss and Neon Paradise, an Arkalon spoken voice (browser Web Speech API, on by default with its own volume control), a mobile-first layout and an installable PWA. See [Identity, onboarding and platform experience](#identity-onboarding-and-platform-experience).

---

## Gameplay and progression

The systems below have no separate deep-dive document, so their details live here.

**Bonuses and streaks**
- Bonus tiers on a win: Common 1.5x to 2.2x, Rare 2.2x to 3.2x, Epic 3.2x to 4.2x, Legendary 5x, Mythical 7x. On a loss a bonus reduces the loss to between 75% and 0% of the bet, and Legendary and above fully negate it. A bonus is guaranteed at least once every 4 matches.
- Win streaks unlock multipliers at 3, 4 and 5 wins (x2, x3, x5), and x5 persists until the streak breaks. The longest streak is tracked on the profile, and the UI color theme and streak badge evolve with each tier.

**Idle auto-bet**
- Unlocks at 1 Sextrigintillion points or Lap 1. Two tick boxes above each live match card (Auto-Bet Left and Auto-Bet Right) place the chosen bet on every incoming match, and switching sides takes effect on the next match.
- It pauses when the tab is hidden, and a resynchronization layer processes any missed matches on return.

**Ascension**
- At 999 Trequinquagintillion points, players can take a Chrono Lap: the balance resets to 200,000 points and the Lap Count increases, with total bets and completion speed feeding the lap and speedrun leaderboards.
- The Infinite Path means players are never forced to prestige: they can decline, keep their balance and chase the all-time ranking, and Ascend later from the profile menu. Unlocked tier stylings stay available after a reset.

**Number tiers**
- The economy scales into vigintillions and beyond, and each tier has its own animated styling: minimal and readable at low tiers, increasingly intense at high ones. Every major event adds new tiers themed to it (for example, lunar glow for Moon's Blessing).
- Players can pin any tier they have unlocked based on their all-time peak, or use auto-style, which advances as new thresholds are reached.
- All numbers in the economy, leaderboards, profiles and feed flow through one BigInt-first formatting engine, so stored and displayed values never diverge.

**Rankings and live stats**
- Dual leaderboards for Players and Predictors with deep-linkable URL state, Daily, Weekly and All-Time filtering, and sorting by Points, Gained, Peak or Win Rate, plus dedicated lap and speedrun boards.
- A live ticker shows daily betting volume, net community gains and the Daily MVP, refreshed every 15 seconds.

**Profiles and match history**
- Each profile tracks 16 data points: a progression snapshot, a ranking snapshot, records (peak, daily high, weekly high), wealth metrics, performance stats and bonus telemetry. Profiles have shareable public URLs, and players can add an optional URL-validated link that shows as an identity badge on leaderboards.
- The match history has three tabs (Recent, Biggest Wins, Best Multipliers) of rich match cards showing outcome, stake, bonus tier, flash event overlays and move comparison. It loads progressively with infinite scroll across 10,000+ retained records.

**Live activity feed**
- A priority-aware stream at the bottom of the screen: priority 0 player events (relics, achievements, streak milestones at 3, 5, 8, 10, 15 and 20) with a gold marker, priority 1 your own results, priority 2 other players' results, priority 3 simulated special events and priority 4 simulated predictions during quiet periods.
- Events display one at a time, live player events appear within 400 ms and always take priority over demo traffic, and feed events bypass Zustand to avoid re-renders.

---

## Systems in motion

<table>
  <tr>
    <td align="center"><strong>Ascension</strong><br /><img src="./assets/ascension_demo.gif" width="200" alt="Ascension demo" /></td>
    <td align="center"><strong>Relics</strong><br /><img src="./assets/relics_demo.gif" width="200" alt="Relics demo" /></td>
    <td align="center"><strong>World Boss</strong><br /><img src="./assets/worldboss_showcase.gif" width="200" alt="World Boss showcase" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Global Events</strong><br /><img src="./assets/globalevents_showcase.gif" width="200" alt="Global Events showcase" /></td>
    <td align="center"><strong>Flash Events</strong><br /><img src="./assets/flasheventanimations.gif" width="200" alt="Flash Event animations" /></td>
    <td align="center"><strong>Festival</strong><br /><img src="./assets/ghost_festival_demo.gif" width="200" alt="Ghost Festival demo" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Neon Paradise</strong><br /><img src="./assets/neonparadise_showcase.gif" width="200" alt="Neon Paradise showcase" /></td>
    <td align="center"><strong>Achievements</strong><br /><img src="./assets/achievements_demo.gif" width="200" alt="Achievements demo" /></td>
    <td align="center"><strong>Number tiers</strong><br /><img src="./assets/rpscolor.gif" width="200" alt="Number tier colors" /></td>
  </tr>
</table>

More recordings, including the Arkalon voice and automation systems, are in the [Extended Media Gallery](./EXTENDED_MEDIA.md).

---

## Engineering highlights

What the codebase does under the hood. This section describes the result of the LLM-generated build.

**1. Transactional prediction resolution**
Balance updates, prediction records, match outcomes, bonuses, streaks and related state changes resolve as one consistent operation, through a single service with a clear transaction boundary instead of separate API paths mutating shared state.
Evidence: tests assert that `prediction_result` is emitted only after COMMIT, that failed transactions roll back, that one bettor's failure does not affect other bettors, that each bettor gets an independent transaction, and that database clients are released on failure.

**2. Exact numbers end to end**
JavaScript numbers lose integer precision past about 9 quadrillion, and compounding multipliers reached that quickly. The economy moved to PostgreSQL `NUMERIC`, native BigInt in Node.js, and a BigInt-first formatting engine that is the single source of truth for parsing, tiered display (M, B, T, up to vigintillions and beyond) and style mapping.
Evidence: tests cover BigInt shorthand parsing, tiered formatting with decimal rules and caps, and BigInt-safe scaling in the event services.

**3. Server-scheduled real-time events over SSE**
World Bosses, Global Events and Festivals are scheduled on the backend and broadcast to every active session over Server-Sent Events, so all players see the same event at the same moment. A boot-id handshake detects fresh deployments and prompts a refresh, heartbeat tracking recovers stale streams, and a BroadcastChannel guard closes duplicate tabs. A production-only proxy buffering problem was fixed with the `X-Accel-Buffering: no` header.
Evidence: tests cover the full World Boss lifecycle (IDLE, WARNING, ACTIVE, QUIET, COOLDOWN), restart recovery, phase guards, SSE broadcasts and festival lockout rules.

**4. A UI that never exhausts the player**
A single win can trigger a Flash Event, an achievement, a relic drop and an Ascension prompt in the same moment. A Zustand-based spectacle queue sequences them: a 1500 ms starting gate, priority ordering, obstructive stages that wait for the player, and non-obstructive stages that flush together, so the betting loop is never blocked for more than about 3 seconds.
Evidence: tests cover delayed popup processing, duplicate prevention, timer cleanup, interruption by bonus stages, achievement batching and expired-event removal.

**5. A high-frequency feed that stays smooth**
The live ticker handles roughly 1.2 events per second, including simulated demo traffic. Events are staged in React refs and applied on a 50 ms loop, animated with GPU-accelerated CSS transforms, and routed around Zustand so they cause no re-renders. Real player events take priority over demo traffic through a priority queue.

**6. Zero-downtime migrations of a live service**
Identity moved from local-storage tokens to the central Arkalon Network: a dual-path "Claim and Link" bridge detected legacy tokens, linked balances and achievements to a master identity, set root-domain SSO cookies and backfilled 1,520 existing records with no service interruption. The production stack also moved from Vercel, Render and Supabase to a single self-managed Hetzner VPS with Docker, Caddy and PostgreSQL 17, restored from a schema-filtered `pg_dump`.

Also solved:

- **Idle auto-bet in background tabs.** The Page Visibility API pauses betting when the tab is hidden, and a resynchronization layer processes missed matches on return, preventing desync against the 100 ms event stream.
- **Stale streams.** Heartbeat tracking and active status messaging recover from intermittent network drops without losing data.
- **Live-first prioritization.** A weighted splice injects real player bets at the front of the processing queue, ahead of demo traffic.
- **Graceful errors.** Middleware turns upload size violations into clean API errors without crashing the process, and preview URL lifecycle management prevents Object URL leaks.

---

## Identity, onboarding and platform experience

**Identity and onboarding**
- Identity is provisioned by the Arkalon Network, so players enter the loop in seconds with no email or registration. First-time visitors see a welcome modal that explains the virtual economy and lets them reroll a generated nickname before their first match.
- Session continuity uses `localStorage`, while recovery and cross-device migration are delegated entirely to the Network, so the app holds no recovery secrets. A one-time, server-persisted tutorial on the first profile visit directs players to secure their identity.
- Returning players see a "What's New" overlay tied to the last acknowledged release version, shown once per deployed version, and an in-app update log documents releases.
- A boot-id handshake over SSE detects new VPS deployments in real time and shows a non-intrusive refresh prompt without interrupting active sessions.

**Arkalon Voice**
- When the Arkalon intervenes, such as when a Festival awakens or the Daily Prophecy is issued, the message is spoken through the browser's Web Speech API, with no external services, audio files or API keys. Festivals have three announcement paths (Chrono-Lap completion, player-triggered, Arkalon-triggered), and the Daily Prophecy has 30 spoken templates.
- A cadence engine inserts micro-pauses and applies a low pitch and reduced rate, voice priming on mount handles asynchronous browser voice loading, and cooldowns prevent collisions with sound effects. It is on by default and has its own volume control. [Watch the voice showcase](https://www.youtube.com/watch?v=u2_66KIsnoo).

**Mobile and PWA**
- On small screens the leaderboard pivots from a wide table to a 14-column grid, so wins, losses, points and peak stay aligned without horizontal scrolling. Profiles use a compact card layout.
- The app is installable on mobile and desktop through a web manifest and the Next.js Metadata API, with touch-friendly targets for actions such as ALL IN and a feed that prepends new matches instantly.

---

## Architecture

| Layer | Stack |
| --- | --- |
| Database | PostgreSQL 17 (self-hosted) |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| State | Zustand (game, user, UI, popup queue) |
| Backend | Node.js, Express, TypeScript |
| Real-time | Server-Sent Events via `/api/live` |
| Match system | Custom generator with persistent 5-second match scheduling |
| Prediction engine | Transactional services with concurrency-safe resolution |
| Observability | Structured SSE logging, Discord webhook alerts |
| Analytics | UTM attribution tracking, aggregated live statistics, admin dashboards |
| Testing | Vitest, React Testing Library |

```mermaid
graph LR
    User([User Browser])
    Next[Next.js Frontend]
    API[Express Backend]
    DB[(PostgreSQL 17)]
    Hub[Arkalon Network Hub]

    User <-->|UI / Zustand| Next
    Next <-->|REST API| API
    API <-->|SQL / BigInt| DB
    API <-->|Identity / SSO| Hub
    API -.->|SSE live stream| User
```

Design decisions:

- **Zero-friction onboarding.** Instant anonymous play with a generated nickname, and no registration step.
- **Custom match generator.** Self-contained server-side match generation with persistent match records and sequential execution.
- **Transactional resolution.** Predictions resolve through one service with atomic database operations, instead of separate API paths mutating shared state.
- **SSE over WebSockets.** The traffic is server-to-client broadcast, so SSE gives simpler operation and lower overhead.
- **Dedicated Express backend.** Long-lived streams, a persistent match scheduler and event timers need a continuously running service.
- **Concurrency-aware event stream.** Real user bets and demo traffic never overlap or block each other.
- **Identity delegated to the Arkalon Network.** Nicknames, recovery and cross-device portability come from the hub, so the app stores no emails, passwords or recovery secrets.
- **Single-tab enforcement.** A BroadcastChannel detects duplicate tabs and closes the redundant stream.

---

## Testing, CI/CD and operations

327 Vitest tests across backend services and frontend components (details in [TESTS.md](./TESTS.md)):

| Area | Covers |
| --- | --- |
| Prediction service | Bet placement, resolution, the 100k floor, relics, festivals, transactional behavior |
| World Boss, Global Event, Flash Event, Festival services | Lifecycles, SSE broadcasts, scaling, rewards, restart recovery, cooldown and lockout rules |
| Relic and Neon Paradise services | Loot tables, pity fallback, duplicate prevention, stage mechanics, payouts, server-side validation |
| Leaderboard, match and match generator services | SQL aggregation, ranking tiebreaks, deterministic winners, scheduling and cleanup |
| Utilities | IPv4 and IPv6 anonymization, BigInt formatting and parsing |
| Frontend components | Betting dashboard, result animations, World Boss arena, relic system, popup queue, idle bet hook, leaderboard |

- **CI** (`ci.yml`): backend tests and a frontend production build on pull requests and pushes to `main` and `develop`.
- **Deploy** (`deploy.yml`): after CI passes, syncs source to a Hetzner VPS through GitHub Actions, rebuilds the Docker images, recreates the containers and verifies a backend health probe.
- **Scheduled maintenance:** `reset-peak-points.yml` resets daily and weekly leaderboard peaks, `reset-oracle-prophecy.yml` generates the daily prophecy (and can be run manually), and `database-cleanup.yml` removes expired predictions and transient match data.
- **Observability:** structured logging of SSE client lifecycle and match errors, and Discord webhook alerts to a private admin channel.
- **Privacy by design:** IP addresses are anonymized at the application boundary, geolocation is resolved offline in memory (`geoip-lite`) to city and country only, audit logs show masked subnets, and no emails, passwords or real names are collected. Retention is enforced by nightly cleanup jobs, as described in the [Privacy Policy](https://network.rpsleague.fi/privacy).

---

## The Arkalon ecosystem

RPS League is one of five apps in production in the Arkalon ecosystem. The ecosystem is a hub-and-satellite design: one identity hub and portal, plus independent apps that each run in their own container with their own isolated database.

| App | Link | What it is |
| --- | --- | --- |
| Arkalon Network | [network.rpsleague.fi](https://network.rpsleague.fi) | Identity hub, app directory, RAG assistant and portal |
| RPS League | [rpsleague.fi](https://rpsleague.fi/) | This game |
| Arkalon Daily | [daily.rpsleague.fi](https://daily.rpsleague.fi) | Five daily cognitive puzzles with streaks and leaderboards |
| Arkalon Laboratories | [labs.rpsleague.fi](https://labs.rpsleague.fi) | Browser idle game with nested prestige and exact numbers to 10^1000 |
| Arkalon Nexus | [nexus.rpsleague.fi](https://nexus.rpsleague.fi) | Anonymous live stats for the whole ecosystem, with no leaderboards |

- **Shared identity:** the Network issues each player a permanent UUID, a generated nickname and a recovery code, and shares the session across apps through first-party cookies on the root domain. A network beacon in each app links players to Arkalon AI, the feedback portal, release updates and the other apps.
- **Shared hosting:** all apps run on one VPS behind Caddy with automatic HTTPS. Each app has its own PostgreSQL database on a private Docker network and its own GitHub Actions deployment, and everything is covered by daily offsite backups.
- **Right-sized backends:** real-time RPS League has a dedicated Express service, while lighter apps use Server Actions in a single container.

---

## How this was built

RPS League was designed and directed by me, and all of its code is generated by LLMs. It began as my Reaktor developer assignment, a static match viewer, and I rebuilt it into this live platform over roughly six months of continuous work, as part of a year of work on the Arkalon ecosystem. The original app followed the same LLM workflow, built incrementally from the assignment requirements and my own ideas, before I moved to the design-first process I use now.

The loop is iterative: I describe what I want, an LLM generates the code, I audit it for errors, playtest, direct the visuals, apply the returned code, test it by hand, and repeat. I also deploy it, monitor it and fix issues in production.

AI use, stated plainly:

- **Code:** all of it is LLM generated, including the logo and points orb icon (SVG), the Tailwind and CSS interface and animations, and the 327 tests.
- **Text:** the Arkalon dialogue and spoken announcement templates were written with LLMs.
- **Audio:** sound effects and music are free Pixabay assets. The Arkalon voice is not an audio file; it is the browser's built-in Web Speech API.
- **Tools:** several LLMs were used across the project.

What is mine: the design, the direction of every change, the playtesting, the deployment and the ongoing operation.

---

## Documentation

| File | Contents |
| --- | --- |
| [RELICS.md](./RELICS.md) | Relic catalog, loadouts, boss-exclusive relics |
| [WORLDBOSSES.md](./WORLDBOSSES.md) | Boss encounters and showcases |
| [GLOBALEVENTS.md](./GLOBALEVENTS.md) | Global event showcases |
| [FLASHEVENTS.md](./FLASHEVENTS.md) | Flash event showcases |
| [FESTIVALS.md](./FESTIVALS.md) | Player festival showcases |
| [NEONPARADISE.md](./NEONPARADISE.md) | The nine bonus stages |
| [ACHIEVEMENTS.md](./ACHIEVEMENTS.md) | The full Achievement Codex |
| [EXTENDED_MEDIA.md](./EXTENDED_MEDIA.md) | Extended recordings |
| [TESTS.md](./TESTS.md) | Full test suite breakdown |
| [CHANGELOG.md](./CHANGELOG.md) | Release history |

---

## Status and roadmap

The core experience is complete: predictions, Ascension, relics, boss raids, global and flash events, festivals, Neon Paradise, achievements and rankings are all live. Development focus has widened to the Arkalon ecosystem, while RPS League stays in production with fixes, events and new features. Next:

- Multi-tiered league layers, so players at every stage have a relevant leaderboard bracket
- A points-based cosmetic marketplace for profile customization
- Friend and group leaderboards
- Shared progression and achievements across Arkalon apps

---

## Compatibility, privacy and license

- **Supported:** modern desktop and mobile browsers (iOS 14+, Android 9+, Chrome, Firefox, Safari). Browsers without native BigInt, such as Internet Explorer and early iPhone models (iPhone 6 and 7), are not supported.
- **Privacy:** coarse city and country only, from offline geolocation. IP addresses are anonymized before processing and never stored, and no emails, passwords or real names are collected. Full details are in the [Privacy Policy](https://network.rpsleague.fi/privacy).
- **Disclaimer:** all points, multipliers and rewards are virtual and cosmetic, with no monetary value. There is no real-money gambling, cash payout or withdrawable reward. See the [Terms of Use](https://network.rpsleague.fi/terms).

Copyright (c) 2026 Alex Degerman. All Rights Reserved.

RPS League and all associated source code, assets, systems and files are proprietary. Unauthorized copying, modification, distribution, public hosting, sublicensing, or use of this software, in whole or in part, is strictly prohibited without prior written permission from the copyright holder.

One of five apps in production in the [Arkalon ecosystem](https://network.rpsleague.fi): Arkalon Network, RPS League, Arkalon Daily, Arkalon Laboratories and Arkalon Nexus.