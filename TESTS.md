# 🧪 Test Suite

Comprehensive unit, integration, and UI tests covering backend services, game logic, economy systems, event orchestration, persistence, and complex frontend interactions.

---

## ⚙️ Backend Test Coverage

The backend services are tested using Vitest to verify database behavior, BigInt scaling boundaries, and stable match lifecycle execution.

- **Prediction Service**: Validates bet placement, prediction resolution, point gain/loss calculations, 100k point floor enforcement, relic mechanics, festival interactions, pagination, user statistics, global betting summaries, database edge cases, and transactional resolution behavior using mocked services and SQL routing. Tests verify that `prediction_result` is emitted only after COMMIT, failed transactions roll back correctly, one user's failure does not affect other bettors, each bettor receives an independent transaction, clients are released on failure, and Arkalon charges occur within the transaction.
- **Arkalon Features**: Verifies Daily Prophecy generation and reset endpoint security.
- **Arkalon Session Service**: Validates cookie parsing and rejection (missing cookies, non-UUID `coreId`, oversized session token), hub `/api/identity/verify` requests with `x-internal-secret`, lowercased `coreId` resolution, `{ valid: false }` handling, hub error and network rejection propagation, 60-second in-memory caching and expiry, and cookie rolling on fresh valid checks.
- **Social Proxy Route**: Verifies unknown action 404 handling, signed-out 401 and hub-unreachable 502 responses, server-side `coreId` and app-field (`app`, `enrich`, `source`) enforcement over client payloads, hub JSON/status passthrough, hub 401-to-502 mapping, and rejected fetch handling.
- **Identity Route (Reroll)**: Verifies session verification enforcement on `POST /reroll` so forged cookies return 401 without calling the hub and verification failures return 502.
- **Flash Event Service**: Tests event triggering, first-flash behavior, relic modifiers, bet consumption, event lifecycle, and expiry handling.
- **Leaderboard Service**: Tests SQL aggregations including player ranking, alphabetical tiebreaking, and time-windowed results.
- **Match Service**: Validates deterministic winner logic, pagination, and player stat aggregation.
- **Relic Service**: Tests loot table rolls, rarity boundaries, Smart Loot fallback behavior, modifiers, cap logic, duplicate prevention, persistence, equipment state handling, and unequip counter reset behavior.
- **Global Event Service**: Coordinates event phases (cooldown, warning, active), validates SSE broadcasts, BigInt-safe scaling, and percentage calculations.
- **World Boss Service**: Validates the full encounter lifecycle (IDLE → WARNING → ACTIVE → QUIET → COOLDOWN), participant scaling, damage and leaderboard logic, phase guards, reward and chest generation, relic interactions, point scaling, achievement evaluation, encounter persistence, restart recovery, external pause/resume integration, and global event coordination.
- **Festival Service**: Manages streak triggers, bonus tiers, cooldown and lockout rules, database updates, and scheduler safety windows.
- **IP Mask Utility**: Validates IPv4/IPv6 anonymization for database storage, human-readable log masking, proxy chain extraction, and edge-case fallback handling.
- **Neon Paradise Service**: Tests bonus stage triggering, session creation and retrieval, client/reconnect state, stage action routing and core stage mechanics, payout calculations, server-side validation, and Neon Paradise milestone tracking.
- **Match Generator Service**: Tests sequential match generation, database persistence, callback ordering, prediction-window timing, duplicate instance prevention, and cleanup behavior.

---

## 💻 Frontend Test Coverage

Frontend verification uses Vitest and React Testing Library to ensure correct rendering, state handling, and UI behavior during dynamic updates.

- **PendingMatchCard**: Confirms player rendering, bet button states, and countdown accuracy.
- **DashboardCard**: Tests betting interactions (MAX, floor clamping, AUTO toggle), user and UI store synchronization, animated balance updates, tooltips, notifications, sound controls, visual mode styling, and browser compatibility states.
- **Header**: Verifies friend notification badge rendering (`0`, `3`, `9+` cap) on the More button and opening the friends drawer from the More menu.
- **FriendsBridge**: Verifies presence heartbeat and summary polling hook calls, `app="rps"` prop forwarding to `FriendsDrawer`, and open/close synchronization with `useUIStore`.
- **Friends Client (`friendActions`)**: Verifies all 16 action functions and request contracts (`credentials: 'include'`, no client-sent player `coreId`), 401 empty-result and signed-out fallbacks, 502 and network failure handling across getters, mutations, and fire-and-forget actions, hub error passthrough and fallback messages, and `sendMessage` response handling.
- **Leaderboard Page**: Verifies default tab state, URL-based tab switching, and empty state handling.
- **Format Utilities**: Validates BigInt shorthand parsing, tiered formatting with decimal rules and caps, and match result calculation from player perspective.
- **Idle Bet Hook**: Tests early-return guard conditions (including document visibility, eligibility, processing state, and user validation), match expiration boundary behavior, idle-side selection, and prediction state transitions during asynchronous API interactions.
- **Neon Paradise Bonus Stages**: Verifies that all nine bonus stage components render correctly.
- **Neon Paradise Container**: Verifies inactive-state rendering, correct bonus stage selection, completed reward rendering, and reward collection state clearing.
- **Match Components**: Verifies prediction success, failure and timeout flows, match rendering, prediction results, loading states, pagination boundaries, and Rock-Paper-Scissors winner logic.
- **Result Animation Overlay**: Verifies win and loss result rendering, bonus tiers and multipliers, Lucky Save, streak bonuses, festival effects, global event echo calculations, and relic slam timing and result state transitions.
- **Recovery Tutorial**: Verifies profile eligibility, tutorial completion status, modal rendering, dismissal, and completion API requests.
- **World Boss Arena**: Verifies missing boss handling, boss model rendering, assembly and death states, encounter countdown calculations, hit and miss result flows, sound triggers, damage number pooling, and damage number expiration.
- **Popup Queue Hook**: Verifies delayed popup processing, duplicate prevention, timer cleanup on unmount, bonus stage interruption handling, flash event activation, global event synchronization, achievement batching, expired event removal, and audio routing for popup-specific themes.
- **Relic System Components**: Verifies empty slot states and capacity indicator accuracy, drawer opening triggers, charge counter progression on equipped relics, readonly state enforcement, discovery drop popup rendering and rarity audio dispatching, immediate auto-equipping into available preset slots, replacement slot selection when loadouts are full, popup dismissal queue handling, drawer visibility toggling, 3-preset tab switching with active in-game indicators, category-specific catalog filtering, one-click auto-equipping from inventory, and combat lock restrictions during active World Boss encounters.