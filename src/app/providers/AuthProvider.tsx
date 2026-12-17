import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, type AuthState } from '../../features/auth/authContext'
import { getCurrentUser } from '../../features/auth/api/authApi'
import { HttpError } from '../../shared/api/httpError'

type AuthProviderProps = {
  children: ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    status: 'checking',
  })

  useEffect(() => {
    const controller = new AbortController()

    async function initializeSession(): Promise<void> {
      try {
        const user = await getCurrentUser(controller.signal)

        if (controller.signal.aborted) {
          return
        }

        setState({
          status: 'authenticated',
          user,
        })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        if (error instanceof HttpError && error.status === 401) {
          setState({
            status: 'unauthenticated',
          })

          return
        }

        setState({
          status: 'error',
          error,
        })
      }
    }

    void initializeSession()

    return () => {
      controller.abort()
    }
  }, [])

  return <AuthContext.Provider value={{ state }}>{children}</AuthContext.Provider>
}
