import { createContext, useContext } from 'react'
import type { CurrentUser, LoginCredentials } from './api/authApi'

export type AuthState =
  | {
      status: 'checking'
    }
  | {
      status: 'authenticated'
      user: CurrentUser
    }
  | {
      status: 'unauthenticated'
    }
  | {
      status: 'error'
      error: unknown
    }

export type AuthOperation = 'idle' | 'logging-in' | 'logging-out' | 'refreshing'

export type AuthContextValue = {
  state: AuthState
  operation: AuthOperation
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
  refreshSession: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
