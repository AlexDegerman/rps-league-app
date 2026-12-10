import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { Request, Response } from 'express'
import {
  INTERNAL_NETWORK_URL,
  INTERNAL_SERVICE_SECRET,
  resolveSessionCoreId
} from '../../services/arkalonSession.js'

const PLAYER_ID = '11111111-1111-4111-8111-111111111111'

function makeReq(cookie?: string): Request {
  return {
    headers: cookie !== undefined ? { cookie } : {}
  } as unknown as Request
}

describe('arkalonSession', () => {
  const mockFetch = vi.fn()

  beforeEach(() => {
    mockFetch.mockReset()
    vi.stubGlobal('fetch', mockFetch)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns null without calling fetch for missing, non-UUID, or oversized cookies', async () => {
    const longToken = 'a'.repeat(513)

    expect(await resolveSessionCoreId(makeReq())).toBeNull()
    expect(
      await resolveSessionCoreId(makeReq(`arkalon_core_id=${PLAYER_ID}`))
    ).toBeNull()
    expect(
      await resolveSessionCoreId(makeReq('arkalon_session=valid-token'))
    ).toBeNull()
    expect(
      await resolveSessionCoreId(
        makeReq('arkalon_core_id=not-a-uuid; arkalon_session=valid-token')
      )
    ).toBeNull()
    expect(
      await resolveSessionCoreId(
        makeReq(`arkalon_core_id=${PLAYER_ID}; arkalon_session=${longToken}`)
      )
    ).toBeNull()

    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('posts to the verify endpoint and returns the coreId lowercased', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ valid: true })
    })

    const upperId = PLAYER_ID.toUpperCase()
    const result = await resolveSessionCoreId(
      makeReq(`arkalon_core_id=${upperId}; arkalon_session=token-case-2`)
    )

    expect(result).toBe(PLAYER_ID)
    expect(mockFetch).toHaveBeenCalledTimes(1)

    const [url, init] = mockFetch.mock.calls[0]! as [string, RequestInit]
    expect(url).toBe(`${INTERNAL_NETWORK_URL}/api/identity/verify`)
    expect(init.method).toBe('POST')
    expect(init.headers).toEqual({
      'Content-Type': 'application/json',
      'x-internal-secret': INTERNAL_SERVICE_SECRET
    })
    expect(JSON.parse(init.body as string)).toEqual({
      coreId: PLAYER_ID,
      sessionToken: 'token-case-2'
    })
  })

  it('returns null when the hub answers valid false', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ valid: false })
    })

    const result = await resolveSessionCoreId(
      makeReq(`arkalon_core_id=${PLAYER_ID}; arkalon_session=token-case-3`)
    )

    expect(result).toBeNull()
  })

  it('throws on non-OK hub response or rejected fetch', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 500 })

    await expect(
      resolveSessionCoreId(
        makeReq(`arkalon_core_id=${PLAYER_ID}; arkalon_session=token-case-4a`)
      )
    ).rejects.toThrow('Session verify responded 500')

    mockFetch.mockRejectedValueOnce(new Error('network error'))

    await expect(
      resolveSessionCoreId(
        makeReq(`arkalon_core_id=${PLAYER_ID}; arkalon_session=token-case-4b`)
      )
    ).rejects.toThrow('network error')
  })

  it('caches a valid pair for 60 seconds before calling the hub again', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ valid: true })
    })

    const req = makeReq(
      `arkalon_core_id=${PLAYER_ID}; arkalon_session=token-case-5`
    )

    expect(await resolveSessionCoreId(req)).toBe(PLAYER_ID)
    expect(mockFetch).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(30_000)
    expect(await resolveSessionCoreId(req)).toBe(PLAYER_ID)
    expect(mockFetch).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(30_001)
    expect(await resolveSessionCoreId(req)).toBe(PLAYER_ID)
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })

  it('rolls cookies forward on a fresh valid check and sets no cookies on a cache hit', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ valid: true })
    })

    const cookie = vi.fn()
    const res = { cookie } as unknown as Response
    const req = makeReq(
      `arkalon_core_id=${PLAYER_ID}; arkalon_session=token-case-6`
    )

    await resolveSessionCoreId(req, res)

    expect(cookie).toHaveBeenCalledTimes(2)
    expect(cookie).toHaveBeenCalledWith('arkalon_core_id', PLAYER_ID, {
      domain: '.rpsleague.fi',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 31_536_000 * 1000
    })
    expect(cookie).toHaveBeenCalledWith('arkalon_session', 'token-case-6', {
      domain: '.rpsleague.fi',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60 * 1000
    })

    cookie.mockClear()
    await resolveSessionCoreId(req, res)
    expect(cookie).not.toHaveBeenCalled()
  })
})
