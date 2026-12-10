import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { friendActions } from '@/lib/friends'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
const OTHER_ID = '22222222-2222-4222-8222-222222222222'

const EXPECTED_ACTIONS = [
  'blockUser',
  'cancelRequest',
  'getBlocked',
  'getFriends',
  'getMessages',
  'getPending',
  'getSummary',
  'markRead',
  'removeFriend',
  'reportPresence',
  'reportUser',
  'respondToRequest',
  'sendMessage',
  'sendRequest',
  'setNote',
  'unblockUser'
]

describe('friendActions', () => {
  const mockFetch = vi.fn()

  beforeEach(() => {
    mockFetch.mockReset()
    vi.stubGlobal('fetch', mockFetch)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('exposes exactly the 16 action functions', () => {
    const keys = Object.keys(friendActions).sort()
    expect(keys).toEqual(EXPECTED_ACTIONS)
    for (const key of keys) {
      expect(typeof friendActions[key as keyof typeof friendActions]).toBe(
        'function'
      )
    }
  })

  it('posts removeFriend with credentials include and no player coreId', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true })
    })

    await friendActions.removeFriend(OTHER_ID)

    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [url, init] = mockFetch.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${API_BASE}/api/social/removeFriend`)
    expect(init.method).toBe('POST')
    expect(init.credentials).toBe('include')

    const parsed = JSON.parse(init.body as string) as Record<string, unknown>
    expect(parsed).toEqual({ otherCoreId: OTHER_ID })
    expect(parsed).not.toHaveProperty('coreId')
  })

  it('handles 401 by returning empty getters and Not signed in. for mutations', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Not signed in' })
    })

    expect(await friendActions.getFriends()).toEqual({
      friends: [],
      meta: { limit: 0, count: 0 }
    })
    expect(await friendActions.getSummary()).toEqual({
      incomingRequests: 0,
      unreadMessages: 0
    })
    expect(await friendActions.removeFriend(OTHER_ID)).toEqual({
      success: false,
      error: 'Not signed in.'
    })
    expect(await friendActions.sendMessage(OTHER_ID, 'hi')).toEqual({
      success: false,
      error: 'Not signed in.'
    })
  })

  it('rejects getters, returns network error on mutations, and resolves fire-and-forget on 502 or network failure', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 502,
      json: async () => ({ error: 'Bad gateway' })
    })

    await expect(friendActions.getFriends()).rejects.toThrow()
    expect(await friendActions.sendRequest('Alice')).toEqual({
      success: false,
      error: 'Could not reach the network. Try again.'
    })
    expect(await friendActions.markRead(OTHER_ID, 'msg-1')).toBeUndefined()
    expect(await friendActions.reportPresence(true)).toBeUndefined()

    mockFetch.mockRejectedValue(new Error('network error'))

    await expect(friendActions.getFriends()).rejects.toThrow('network error')
    expect(await friendActions.sendRequest('Alice')).toEqual({
      success: false,
      error: 'Could not reach the network. Try again.'
    })
    expect(await friendActions.markRead(OTHER_ID, 'msg-1')).toBeUndefined()
    expect(await friendActions.reportPresence(false)).toBeUndefined()
  })

  it('passes through hub error strings and falls back when error is missing', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ success: false, error: 'Already friends' })
    })
    expect(await friendActions.sendRequest('Alice')).toEqual({
      success: false,
      error: 'Already friends'
    })

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ success: false })
    })
    expect(await friendActions.sendRequest('Alice')).toEqual({
      success: false,
      error: 'Something went wrong. Try again.'
    })
  })

  it('returns the message on a successful sendMessage', async () => {
    const message = {
      id: 'msg-1',
      senderCoreId: '11111111-1111-4111-8111-111111111111',
      recipientCoreId: OTHER_ID,
      body: 'hello',
      createdAt: '2026-04-02T10:00:00Z'
    }
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true, message })
    })

    expect(await friendActions.sendMessage(OTHER_ID, 'hello')).toEqual({
      success: true,
      message
    })
  })
})
