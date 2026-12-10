import type { ReactNode } from 'react'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import Header from '@/components/ui/Header'
import { useUIStore } from '@/app/stores/uiStore'
import { useFriendsSummary } from '@alexdegerman/arkalonfriends'

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string
    children: ReactNode
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}))

vi.mock('next/image', () => ({
  default: ({
    priority: _priority,
    alt,
    ...props
  }: {
    priority?: boolean
    alt: string
  }) => <img alt={alt} {...props} />
}))

vi.mock('next/navigation', () => ({
  usePathname: () => '/'
}))

vi.mock('@alexdegerman/arkalonfriends', () => ({
  useFriendsSummary: vi.fn(() => ({
    total: 0,
    incomingRequests: 0,
    unreadMessages: 0
  }))
}))

vi.mock('@/app/stores/userStore', () => ({
  useUserStore: (
    selector: (s: { initUser: () => void; shortId: string | null }) => unknown
  ) => selector({ initUser: vi.fn(), shortId: null })
}))

vi.mock('@/app/stores/gameStore', () => ({
  useGameStore: (
    selector: (s: {
      visualMode: string | null
      festivalModeKey: string | null
    }) => unknown
  ) => selector({ visualMode: null, festivalModeKey: null })
}))

vi.mock('@/lib/oracleTTS', () => ({
  primeOracleVoices: vi.fn()
}))

vi.mock('@/constants/events', () => ({
  EVENT_HEADER_CONFIG: {}
}))

describe('Header', () => {
  const mockUseFriendsSummary = vi.mocked(useFriendsSummary)

  beforeEach(() => {
    vi.clearAllMocks()
    useUIStore.setState({ friendsDrawerOpen: false })
  })

  afterEach(() => {
    cleanup()
  })

  it('renders no badge for 0, 3 for 3, and 9+ for 10', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })
    const { rerender } = render(<Header />)
    expect(
      screen.queryByRole('img', { name: /friend notifications/i })
    ).not.toBeInTheDocument()

    mockUseFriendsSummary.mockReturnValue({
      total: 3,
      incomingRequests: 3,
      unreadMessages: 0
    })
    rerender(<Header />)
    expect(
      screen.getByRole('img', { name: '3 friend notifications' })
    ).toHaveTextContent('3')

    mockUseFriendsSummary.mockReturnValue({
      total: 10,
      incomingRequests: 4,
      unreadMessages: 6
    })
    rerender(<Header />)
    expect(
      screen.getByRole('img', { name: '10 friend notifications' })
    ).toHaveTextContent('9+')
  })

  it('opens the More menu and opens the friends drawer when Friends is clicked', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })
    render(<Header />)

    fireEvent.click(screen.getByRole('button', { name: /more/i }))
    const friendsBtn = screen.getByRole('button', { name: /friends/i })
    expect(friendsBtn).toBeInTheDocument()

    fireEvent.click(friendsBtn)
    expect(
      screen.queryByRole('button', { name: /friends/i })
    ).not.toBeInTheDocument()
    expect(useUIStore.getState().friendsDrawerOpen).toBe(true)
  })
})
