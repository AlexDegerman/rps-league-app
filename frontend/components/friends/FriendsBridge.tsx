'use client'

import {
  FriendsDrawer,
  useFriendsSummary,
  usePresenceHeartbeat
} from '@alexdegerman/arkalonfriends'
import { friendActions } from '@/lib/friends'
import { useUIStore } from '@/app/stores/uiStore'

// Keeps one shared heartbeat and summary poller alive on every page
// and hosts the friends drawer so it opens from anywhere
export default function FriendsBridge() {
  usePresenceHeartbeat(friendActions.reportPresence)
  useFriendsSummary(friendActions.getSummary)
  const open = useUIStore((s) => s.friendsDrawerOpen)
  const setFriendsDrawerOpen = useUIStore((s) => s.setFriendsDrawerOpen)

  return (
    <FriendsDrawer
      {...friendActions}
      app="rps"
      open={open}
      onClose={() => setFriendsDrawerOpen(false)}
    />
  )
}
