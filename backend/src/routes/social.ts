import { Router, type Request, type Response } from 'express'
import {
  INTERNAL_NETWORK_URL,
  INTERNAL_SERVICE_SECRET,
  resolveSessionCoreId
} from '../services/arkalonSession.js'

const router = Router()
const APP = 'rps'
const HUB_TIMEOUT_MS = 8000

// Hub path for each friend action the frontend may call
const HUB_PATHS = new Map<string, string>([
  ['getFriends', '/api/friends/list'],
  ['getPending', '/api/friends/pending'],
  ['getBlocked', '/api/friends/blocked'],
  ['getSummary', '/api/friends/summary'],
  ['getMessages', '/api/messages/history'],
  ['sendRequest', '/api/friends/request'],
  ['respondToRequest', '/api/friends/respond'],
  ['removeFriend', '/api/friends/remove'],
  ['cancelRequest', '/api/friends/cancel'],
  ['blockUser', '/api/friends/block'],
  ['unblockUser', '/api/friends/unblock'],
  ['reportUser', '/api/friends/report'],
  ['setNote', '/api/friends/note/set'],
  ['sendMessage', '/api/messages/send'],
  ['markRead', '/api/friends/read'],
  ['reportPresence', '/api/friends/presence/heartbeat']
])

router.post('/:action', async (req: Request, res: Response) => {
  const rawAction = req.params.action
  const action = typeof rawAction === 'string' ? rawAction : ''
  const path = HUB_PATHS.get(action)
  if (!path) return res.status(404).json({ error: 'Unknown action' })

  let coreId: string | null
  try {
    coreId = await resolveSessionCoreId(req, res)
  } catch {
    return res.status(502).json({ error: 'Network unavailable' })
  }
  if (!coreId) return res.status(401).json({ error: 'Not signed in' })

  const input =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? (req.body as Record<string, unknown>)
      : {}

  // Identity and app fields always come from the server, never the client
  const body: Record<string, unknown> = { ...input, coreId }
  if (action === 'getFriends') {
    body.enrich = true
    body.app = APP
  }
  if (action === 'reportPresence') body.app = APP
  if (action === 'reportUser') body.source = APP

  try {
    const response = await fetch(`${INTERNAL_NETWORK_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-internal-secret': INTERNAL_SERVICE_SECRET
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(HUB_TIMEOUT_MS)
    })
    const data = await response.json().catch(() => null)
    // A hub 401 means a bad internal secret, not a signed-out player
    const status = response.status === 401 ? 502 : response.status
    return res.status(status).json(data ?? { error: 'Hub error' })
  } catch {
    return res.status(502).json({ error: 'Network unavailable' })
  }
})

export default router
