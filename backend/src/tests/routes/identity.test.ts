import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import express from 'express'
import request from 'supertest'
import identityRouter from '../../routes/identity.js'
import { resolveSessionCoreId } from '../../services/arkalonSession.js'

vi.mock('../../services/arkalonSession.js', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('../../services/arkalonSession.js')>()
  return {
    ...actual,
    resolveSessionCoreId: vi.fn()
  }
})

const PLAYER_ID = '11111111-1111-4111-8111-111111111111'

const app = express()
app.use(express.json())
app.use('/api/identity', identityRouter)

describe('identityRouter reroll', () => {
  const mockResolve = vi.mocked(resolveSessionCoreId)
  const mockFetch = vi.fn()

  beforeEach(() => {
    mockFetch.mockReset()
    vi.stubGlobal('fetch', mockFetch)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns 401 and skips reroll when session is invalid', async () => {
    mockResolve.mockResolvedValue(null)

    const res = await request(app)
      .post('/api/identity/reroll')
      .set('Cookie', `arkalon_core_id=${PLAYER_ID}`)
      .send({})

    expect(res.status).toBe(401)
    expect(res.body).toEqual({ success: false, error: 'No session' })
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('returns 502 when resolveSessionCoreId throws', async () => {
    mockResolve.mockRejectedValue(new Error('hub down'))

    const res = await request(app).post('/api/identity/reroll').send({})

    expect(res.status).toBe(502)
    expect(res.body).toEqual({ success: false, error: 'Reroll failed' })
    expect(mockFetch).not.toHaveBeenCalled()
  })
})
