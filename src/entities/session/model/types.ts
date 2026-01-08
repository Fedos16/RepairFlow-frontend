import type { User } from '@/shared/api/types'

export interface SessionState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  sessionId: string | null
  isAuthenticated: boolean
}
