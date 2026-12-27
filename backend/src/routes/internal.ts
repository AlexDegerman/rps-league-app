import { Router } from 'express'
import pool from '../utils/db.js'
import { logger } from '../utils/logger.js'
import { requireInternalSecret } from '../utils/internalAuth.js'

const router = Router()

const DAY_MS = 86_400_000
const RARITIES = ['COMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHICAL'] as const

interface UsersRow {
  total: string
  new_24h: string
  new_7d: string
  active_seconds: string
  points: string
  laps: string
  chests: string
  flash_events: string
  festivals: string
  bonus_stages: string
  global_events: string
  laps_0: string
  laps_1: string
  laps_2_4: string
  laps_5_9: string
  laps_10_plus: string
}

interface PredictionsRow {
  active_24h: string
  active_7d: string
}

interface TotalsRow {
  matches: string
  predictions: string
  achievements: string
  bosses_spawned: string
  bosses_defeated: string
}

interface RarityRow {
  rarity: string
  count: string
}

// Accounts are created on page load, so only finished predictions make a player
const PLAYED_SQL = '(COALESCE(wins, 0) + COALESCE(losses, 0)) > 0'

const USERS_SQL = `
  SELECT
    COUNT(*) FILTER (WHERE ${PLAYED_SQL})::text AS total,
    COUNT(*) FILTER (
      WHERE joined_date >= $1::bigint
        AND ${PLAYED_SQL}
    )::text AS new_24h,
    COUNT(*) FILTER (
      WHERE joined_date >= $2::bigint
        AND ${PLAYED_SQL}
    )::text AS new_7d,
    COALESCE(SUM(active_seconds), 0)::text AS active_seconds,
    COALESCE(SUM(points), 0)::text AS points,
    COALESCE(SUM(laps), 0)::text AS laps,
    COALESCE(SUM(world_boss_chests_opened), 0)::text AS chests,
    COALESCE(SUM(total_flash_events_caught), 0)::text AS flash_events,
    COALESCE(SUM(festivals_triggered), 0)::text AS festivals,
    COALESCE(SUM(bonus_stages_played), 0)::text AS bonus_stages,
    COALESCE(SUM(global_event_participations), 0)::text AS global_events,
    COUNT(*) FILTER (
      WHERE COALESCE(laps, 0) = 0
        AND ${PLAYED_SQL}
    )::text AS laps_0,
    COUNT(*) FILTER (WHERE COALESCE(laps, 0) = 1)::text AS laps_1,
    COUNT(*) FILTER (WHERE COALESCE(laps, 0) BETWEEN 2 AND 4)::text AS laps_2_4,
    COUNT(*) FILTER (WHERE COALESCE(laps, 0) BETWEEN 5 AND 9)::text AS laps_5_9,
    COUNT(*) FILTER (WHERE COALESCE(laps, 0) >= 10)::text AS laps_10_plus
  FROM users
`

const PREDICTIONS_SQL = `
  SELECT
    COUNT(DISTINCT user_id) FILTER (WHERE created_at >= $1::bigint)::text AS active_24h,
    COUNT(DISTINCT user_id) FILTER (WHERE created_at >= $2::bigint)::text AS active_7d
  FROM predictions
`

// Matches and predictions are pruned, so all-time totals come from the
// counter row and the predictions id sequence instead of row counts
const TOTALS_SQL = `
  SELECT
    COALESCE((SELECT value FROM nexus_counters WHERE key = 'matches_total'), 0)::text AS matches,
    (SELECT last_value FROM predictions_id_seq)::text AS predictions,
    (SELECT COUNT(*) FROM user_achievements)::text AS achievements,
    (SELECT COUNT(*) FROM world_boss_encounters)::text AS bosses_spawned,
    (SELECT COUNT(*) FROM world_boss_encounters WHERE outcome = 'DEFEAT')::text AS bosses_defeated
  FROM (SELECT 1) AS single_row
`

const RARITY_SQL = `
  SELECT
    rarity,
    COUNT(*)::text AS count
  FROM relics
  GROUP BY rarity
`

// Numeric sums can arrive with a decimal part, the contract wants whole numbers
function whole(raw: string): string {
  return raw.split('.')[0] || '0'
}

function readPlaytime(activeSeconds: string) {
  const trackedSince = process.env.PLAYTIME_TRACKED_SINCE ?? ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trackedSince)) return null
  return { activeSeconds: whole(activeSeconds), trackedSince }
}

router.get('/nexus-stats', requireInternalSecret, async (_req, res) => {
  try {
    const now = Date.now()
    const windows = [String(now - DAY_MS), String(now - 7 * DAY_MS)]

    const [usersRes, predictionsRes, totalsRes, rarityRes] = await Promise.all([
      pool.query<UsersRow>(USERS_SQL, windows),
      pool.query<PredictionsRow>(PREDICTIONS_SQL, windows),
      pool.query<TotalsRow>(TOTALS_SQL),
      pool.query<RarityRow>(RARITY_SQL)
    ])

    const u = usersRes.rows[0]
    const p = predictionsRes.rows[0]
    const t = totalsRes.rows[0]
    if (!u || !p || !t) throw new Error('Empty aggregate result')

    const rarityCounts = new Map(
      rarityRes.rows.map((row) => [row.rarity, Number(row.count)])
    )
    const relicsByRarity: Record<string, number> = {}
    let relicsTotal = 0
    for (const rarity of RARITIES) {
      const count = rarityCounts.get(rarity) ?? 0
      relicsByRarity[rarity] = count
      relicsTotal += count
    }

    res.setHeader('Cache-Control', 'no-store, no-cache')
    res.status(200).json({
      schemaVersion: 1,
      app: 'rps',
      generatedAt: new Date().toISOString(),
      players: {
        total: Number(u.total),
        active24h: Number(p.active_24h),
        active7d: Number(p.active_7d),
        new24h: Number(u.new_24h),
        new7d: Number(u.new_7d)
      },
      playtime: readPlaytime(u.active_seconds),
      metrics: {
        matches_total: t.matches,
        predictions_total: t.predictions,
        points_in_circulation: whole(u.points),
        laps_total: whole(u.laps),
        relics_total: String(relicsTotal),
        achievements_unlocked_total: t.achievements,
        world_bosses_spawned_total: t.bosses_spawned,
        world_bosses_defeated_total: t.bosses_defeated,
        world_boss_chests_opened_total: whole(u.chests),
        flash_events_caught_total: whole(u.flash_events),
        festivals_triggered_total: whole(u.festivals),
        bonus_stages_played_total: whole(u.bonus_stages),
        global_event_participations_total: whole(u.global_events)
      },
      distributions: {
        relics_by_rarity: relicsByRarity,
        players_by_laps: {
          '0': Number(u.laps_0),
          '1': Number(u.laps_1),
          '2-4': Number(u.laps_2_4),
          '5-9': Number(u.laps_5_9),
          '10+': Number(u.laps_10_plus)
        }
      }
    })
  } catch (err) {
    logger.error('Nexus stats failed', {
      message: err instanceof Error ? err.message : String(err)
    })
    res.status(500).json({ error: 'Failed to query stats' })
  }
})

export default router
