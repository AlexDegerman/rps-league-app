import type {
  ActionResult,
  ChatActions,
  ChatHistory,
  ChatSendResult,
  EnrichedFriend,
  Friend,
  FriendActions,
  FriendRequest,
  FriendsMeta,
  FriendsSummary
} from '@alexdegerman/arkalonfriends'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

const SIGNED_OUT = 'Not signed in.'
const NETWORK_ERROR = 'Could not reach the network. Try again.'
const FAILURE = 'Something went wrong. Try again.'

class SignedOutError extends Error {}

type FriendsResult = { friends: EnrichedFriend[]; meta: FriendsMeta }
type PendingResult = { incoming: FriendRequest[]; outgoing: FriendRequest[] }

async function post<T>(
  action: string,
  body: Record<string, unknown> = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}/api/social/${action}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (res.status === 401) throw new SignedOutError()
  if (!res.ok) throw new Error(`Friends ${action} responded ${res.status}`)
  return (await res.json()) as T
}

// Getters return the fallback when signed out and throw on any other failure
async function read<T>(
  action: string,
  fallback: T,
  body?: Record<string, unknown>
): Promise<T> {
  try {
    return await post<T>(action, body)
  } catch (err) {
    if (err instanceof SignedOutError) return fallback
    throw err
  }
}

// Mutations never throw
async function mutate(
  action: string,
  body: Record<string, unknown>
): Promise<ActionResult> {
  try {
    const result = await post<ActionResult>(action, body)
    return result.success
      ? { success: true }
      : { success: false, error: result.error ?? FAILURE }
  } catch (err) {
    return {
      success: false,
      error: err instanceof SignedOutError ? SIGNED_OUT : NETWORK_ERROR
    }
  }
}

async function fire(
  action: string,
  body: Record<string, unknown>
): Promise<void> {
  try {
    await post(action, body)
  } catch {}
}

// Same contract as createFriendActions, routed through the RPS backend
export const friendActions: FriendActions & ChatActions = {
  getFriends: () =>
    read<FriendsResult>('getFriends', {
      friends: [],
      meta: { limit: 0, count: 0 }
    }),

  getPending: () =>
    read<PendingResult>('getPending', { incoming: [], outgoing: [] }),

  getBlocked: () => read<Friend[]>('getBlocked', []),

  getSummary: () =>
    read<FriendsSummary>('getSummary', {
      incomingRequests: 0,
      unreadMessages: 0
    }),

  getMessages: (coreId, afterId, beforeId) =>
    read<ChatHistory>(
      'getMessages',
      { allowed: false, messages: [] },
      { otherCoreId: coreId, afterId, beforeId }
    ),

  sendRequest: (query) => mutate('sendRequest', { query }),

  respondToRequest: (requestId, accept) =>
    mutate('respondToRequest', { requestId, accept }),

  removeFriend: (coreId) => mutate('removeFriend', { otherCoreId: coreId }),

  cancelRequest: (requestId) => mutate('cancelRequest', { requestId }),

  blockUser: (coreId) => mutate('blockUser', { otherCoreId: coreId }),

  unblockUser: (coreId) => mutate('unblockUser', { otherCoreId: coreId }),

  reportUser: (coreId, reason, details) =>
    mutate('reportUser', { reportedCoreId: coreId, reason, details }),

  setNote: (coreId, note) => mutate('setNote', { friendCoreId: coreId, note }),

  sendMessage: async (coreId, body) => {
    try {
      const result = await post<ChatSendResult>('sendMessage', {
        otherCoreId: coreId,
        body
      })
      return result.success
        ? { success: true, message: result.message }
        : { success: false, error: result.error ?? FAILURE }
    } catch (err) {
      return {
        success: false,
        error: err instanceof SignedOutError ? SIGNED_OUT : NETWORK_ERROR
      }
    }
  },

  markRead: (friendCoreId, messageId) =>
    fire('markRead', { friendCoreId, messageId }),

  reportPresence: (isInteraction) => fire('reportPresence', { isInteraction })
}
