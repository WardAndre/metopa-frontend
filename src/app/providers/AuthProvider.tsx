import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AuthContext, type AuthOperation, type AuthState } from '../../features/auth/authContext'
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  type LoginCredentials,
} from '../../features/auth/api/authApi'
import { HttpError } from '../../shared/api/httpError'

type AuthProviderProps = {
  children: ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    status: 'checking',
  })

  const [operation, setOperation] = useState<AuthOperation>('idle')

  const stateRef = useRef<AuthState>(state)
  const activeOperation = useRef<AbortController | null>(null)
  const mountedRef = useRef(false)

  const updateState = useCallback((nextState: AuthState): void => {
    stateRef.current = nextState
    setState(nextState)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    mountedRef.current = true

    async function initializeSession(): Promise<void> {
      try {
        const user = await getCurrentUser(controller.signal)

        if (controller.signal.aborted) {
          return
        }

        updateState({
          status: 'authenticated',
          user,
        })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        if (error instanceof HttpError && error.status === 401) {
          updateState({
            status: 'unauthenticated',
          })

          return
        }

        updateState({
          status: 'error',
          error,
        })
      }
    }

    void initializeSession()

    return () => {
      mountedRef.current = false

      controller.abort()
      activeOperation.current?.abort()
      activeOperation.current = null
    }
  }, [updateState])

  function startOperation(
    nextOperation: Exclude<AuthOperation, 'idle'>,
    expectedStatus: 'authenticated' | 'unauthenticated',
  ): AbortController {
    if (!mountedRef.current) {
      throw new Error('Authentication provider is not active')
    }

    if (activeOperation.current !== null) {
      throw new Error('An authentication operation is already in progress')
    }

    if (stateRef.current.status !== expectedStatus) {
      throw new Error('Authentication operation is not allowed in the current state')
    }

    const controller = new AbortController()

    activeOperation.current = controller
    setOperation(nextOperation)

    return controller
  }

  function finishOperation(controller: AbortController): void {
    if (activeOperation.current === controller) {
      activeOperation.current = null
      setOperation('idle')
    }
  }

  async function login(credentials: LoginCredentials): Promise<void> {
    const controller = startOperation('logging-in', 'unauthenticated')
    const { signal } = controller

    let loginAccepted = false

    try {
      await loginRequest(credentials, signal)

      loginAccepted = true

      signal.throwIfAborted()

      const user = await getCurrentUser(signal)

      signal.throwIfAborted()

      updateState({
        status: 'authenticated',
        user,
      })
    } catch (error) {
      if (!signal.aborted) {
        if (error instanceof HttpError && error.status === 401) {
          updateState({
            status: 'unauthenticated',
          })
        } else if (loginAccepted || !(error instanceof HttpError && error.status === 403)) {
          updateState({
            status: 'error',
            error,
          })
        }
      }

      throw error
    } finally {
      finishOperation(controller)
    }
  }

  async function logout(): Promise<void> {
    const controller = startOperation('logging-out', 'authenticated')
    const { signal } = controller

    try {
      await logoutRequest(signal)

      signal.throwIfAborted()

      updateState({
        status: 'unauthenticated',
      })
    } catch (error) {
      if (!signal.aborted && !(error instanceof HttpError && error.status === 403)) {
        updateState({
          status: 'error',
          error,
        })
      }

      throw error
    } finally {
      finishOperation(controller)
    }
  }

  return (
    <AuthContext.Provider value={{ state, operation, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
