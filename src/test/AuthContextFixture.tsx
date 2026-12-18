import type { ReactNode } from 'react'
import { AuthContext, type AuthState } from '../features/auth/authContext'

type AuthContextFixtureProps = {
  children: ReactNode
  state?: AuthState
}

async function unsupportedOperation(): Promise<void> {
  throw new Error('AuthContextFixture does not support authentication operations')
}

export default function AuthContextFixture({
  children,
  state = { status: 'unauthenticated' },
}: AuthContextFixtureProps) {
  return (
    <AuthContext.Provider
      value={{
        state,
        operation: 'idle',
        login: unsupportedOperation,
        logout: unsupportedOperation,
        refreshSession: unsupportedOperation,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
