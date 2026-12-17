import { createContext, useContext } from 'react'
import type { CurrentUser } from './api/authApi'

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

export type AuthContextValue = {
  state: AuthState
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
