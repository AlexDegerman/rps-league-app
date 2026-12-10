import type { Request, Response } from 'express'

export const INTERNAL_NETWORK_URL =
  process.env.INTERNAL_NETWORK_URL || 'http://arkalon-network:3000'
export const INTERNAL_SERVICE_SECRET = process.env.INTERNAL_SERVICE_SECRET || ''

const VERIFY_TIMEOUT_MS = 5000
const CACHE_TTL_MS = 60_000
const CACHE_MAX = 5000
const MAX_TOKEN_LENGTH = 512
const ONE_YEAR_MS = 31_536_000 * 1000
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000
const COOKIE_OPTIONS = {
  domain: '.rpsleague.fi',
  httpOnly: true,
  secure: true,
  sameSite: 'lax' as const,
  path: '/'
}
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

// Verified cookie pairs, so friend polling does not ask the hub on every call
const verified = new Map<string, number>()

function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.cookie
  if (!raw) return undefined
  const match = raw.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`))
  return match && match[1] ? decodeURIComponent(match[1]) : undefined
}

// Returns the signed-in player, null when signed out, throws when the hub is unreachable.
// Pass res so a fresh hub check can roll the cookies forward with the session.
export async function resolveSessionCoreId(
  req: Request,
  res?: Response
): Promise<string | null> {
  const coreId = readCookie(req, 'arkalon_core_id')?.toLowerCase()
  const sessionToken = readCookie(req, 'arkalon_session')
  if (
    !coreId ||
    !sessionToken ||
    !UUID_RE.test(coreId) ||
    sessionToken.length > MAX_TOKEN_LENGTH
  ) {
    return null
  }

  const key = `${coreId}:${sessionToken}`
  const cachedUntil = verified.get(key)
  if (cachedUntil && cachedUntil > Date.now()) return coreId

  const response = await fetch(`${INTERNAL_NETWORK_URL}/api/identity/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-internal-secret': INTERNAL_SERVICE_SECRET
    },
    body: JSON.stringify({ coreId, sessionToken }),
    signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS)
  })
  if (!response.ok) {
    throw new Error(`Session verify responded ${response.status}`)
  }

  const data = (await response.json()) as { valid?: boolean }
  if (!data.valid) return null

  if (res) {
    res.cookie('arkalon_core_id', coreId, {
      ...COOKIE_OPTIONS,
      maxAge: ONE_YEAR_MS
    })
    res.cookie('arkalon_session', sessionToken, {
      ...COOKIE_OPTIONS,
      maxAge: THIRTY_DAYS_MS
    })
  }

  if (verified.size >= CACHE_MAX) {
    const oldest = verified.keys().next().value
    if (oldest !== undefined) verified.delete(oldest)
  }
  verified.set(key, Date.now() + CACHE_TTL_MS)
  return coreId
}
