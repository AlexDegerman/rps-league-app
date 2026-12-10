import { render, screen, fireEvent, act, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import FriendsBridge from '@/components/friends/FriendsBridge'
import { useUIStore } from '@/app/stores/uiStore'
import {
  useFriendsSummary,
  usePresenceHeartbeat
} from '@alexdegerman/arkalonfriends'

vi.mock('@alexdegerman/arkalonfriends', () => ({
  usePresenceHeartbeat: vi.fn(),
  useFriendsSummary: vi.fn(() => ({
    total: 0,
    incomingRequests: 0,
    unreadMessages: 0
  })),
  FriendsDrawer: vi.fn(
    ({
      app,
      open,
      onClose
    }: {
      app: string
      open: boolean
      onClose: () => void
    }) => (
      <div data-testid="friends-drawer" data-app={app} data-open={String(open)}>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    )
  )
}))

describe('FriendsBridge', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useUIStore.setState({ friendsDrawerOpen: false })
  })

  afterEach(() => {
    cleanup()
  })

  it('calls presence and summary hooks once each and passes app="rps" to the drawer', () => {
    render(<FriendsBridge />)

    expect(usePresenceHeartbeat).toHaveBeenCalledTimes(1)
    expect(useFriendsSummary).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('friends-drawer')).toHaveAttribute(
      'data-app',
      'rps'
    )
  })

  it('syncs drawer open state with useUIStore and closes via onClose', () => {
    render(<FriendsBridge />)

    const drawer = screen.getByTestId('friends-drawer')
    expect(drawer).toHaveAttribute('data-open', 'false')

    act(() => {
      useUIStore.getState().setFriendsDrawerOpen(true)
    })
    expect(drawer).toHaveAttribute('data-open', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(useUIStore.getState().friendsDrawerOpen).toBe(false)
    expect(drawer).toHaveAttribute('data-open', 'false')
  })
})
