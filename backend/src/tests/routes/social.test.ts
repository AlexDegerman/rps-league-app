import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import express from 'express'
import request from 'supertest'
import socialRouter from '../../routes/social.js'
import {
  INTERNAL_NETWORK_URL,
  INTERNAL_SERVICE_SECRET,
  resolveSessionCoreId
} from '../../services/arkalonSession.js'

vi.mock('../../services/arkalonSession.js', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('../../services/arkalonSession.js')>()
  return {
    ...actual,
    resolveSessionCoreId: vi.fn()
  }
})

const PLAYER_ID = '11111111-1111-4111-8111-111111111111'
const OTHER_ID = '22222222-2222-4222-8222-222222222222'

const app = express()
app.use(express.json())
app.use('/api/social', socialRouter)

describe('socialRouter', () => {
  const mockResolve = vi.mocked(resolveSessionCoreId)
  const mockFetch = vi.fn()

  beforeEach(() => {
    mockFetch.mockReset()
    vi.stubGlobal('fetch', mockFetch)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns 404 for an unknown action without resolving session or calling hub', async () => {
    const res = await request(app).post('/api/social/unknownAction').send({})

    expect(res.status).toBe(404)
    expect(mockResolve).not.toHaveBeenCalled()
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('returns 401 when the player is signed out without calling the hub', async () => {
    mockResolve.mockResolvedValue(null)

    const res = await request(app).post('/api/social/getFriends').send({})

    expect(res.status).toBe(401)
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('returns 502 when resolveSessionCoreId throws', async () => {
    mockResolve.mockRejectedValue(new Error('hub down'))

    const res = await request(app).post('/api/social/getFriends').send({})

    expect(res.status).toBe(502)
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('forwards removeFriend with x-internal-secret and overrides client coreId', async () => {
    mockResolve.mockResolvedValue(PLAYER_ID)
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true })
    })

    const res = await request(app)
      .post('/api/social/removeFriend')
      .send({ coreId: OTHER_ID, otherCoreId: OTHER_ID })

    expect(res.status).toBe(200)
    const [url, init] = mockFetch.mock.calls[0]! as [string, RequestInit]
    expect(url).toBe(`${INTERNAL_NETWORK_URL}/api/friends/remove`)
    expect(init.headers).toEqual({
      'Content-Type': 'application/json',
      'x-internal-secret': INTERNAL_SERVICE_SECRET
    })
    expect(JSON.parse(init.body as string)).toEqual({
      coreId: PLAYER_ID,
      otherCoreId: OTHER_ID
    })
  })

  it('overrides client app fields on getFriends, reportPresence, and reportUser', async () => {
    mockResolve.mockResolvedValue(PLAYER_ID)
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({})
    })

    await request(app)
      .post('/api/social/getFriends')
      .send({ app: 'network', enrich: false })

    const getFriendsBody = JSON.parse(
      (mockFetch.mock.calls[0]![1] as RequestInit).body as string
    )
    expect(getFriendsBody).toEqual({
      coreId: PLAYER_ID,
      enrich: true,
      app: 'rps'
    })

    await request(app)
      .post('/api/social/reportPresence')
      .send({ app: 'network', isInteraction: true })

    const presenceBody = JSON.parse(
      (mockFetch.mock.calls[1]![1] as RequestInit).body as string
    )
    expect(presenceBody).toEqual({
      coreId: PLAYER_ID,
      isInteraction: true,
      app: 'rps'
    })

    await request(app)
      .post('/api/social/reportUser')
      .send({ source: 'network', reportedCoreId: OTHER_ID, reason: 'spam' })

    const reportBody = JSON.parse(
      (mockFetch.mock.calls[2]![1] as RequestInit).body as string
    )
    expect(reportBody).toEqual({
      coreId: PLAYER_ID,
      reportedCoreId: OTHER_ID,
      reason: 'spam',
      source: 'rps'
    })
  })

  it('passes through hub 200 failure JSON and hub 400 status', async () => {
    mockResolve.mockResolvedValue(PLAYER_ID)

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ success: false, error: 'Already friends' })
    })
    const okRes = await request(app).post('/api/social/sendRequest').send({})
    expect(okRes.status).toBe(200)
    expect(okRes.body).toEqual({ success: false, error: 'Already friends' })

    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Bad request' })
    })
    const badRes = await request(app).post('/api/social/sendRequest').send({})
    expect(badRes.status).toBe(400)
    expect(badRes.body).toEqual({ error: 'Bad request' })
  })

  it('maps a hub 401 response to 502', async () => {
    mockResolve.mockResolvedValue(PLAYER_ID)
    mockFetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Unauthorized' })
    })

    const res = await request(app).post('/api/social/getFriends').send({})

    expect(res.status).toBe(502)
  })

  it('returns 502 when hub fetch rejects', async () => {
    mockResolve.mockResolvedValue(PLAYER_ID)
    mockFetch.mockRejectedValue(new Error('network error'))

    const res = await request(app).post('/api/social/getFriends').send({})

    expect(res.status).toBe(502)
  })
})
