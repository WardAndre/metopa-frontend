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

type SessionCheckResult = Exclude<AuthState, { status: 'checking' }>

async function readSession(signal: AbortSignal): Promise<SessionCheckResult> {
  try {
    const user = await getCurrentUser(signal)

    return {
      status: 'authenticated',
      user,
    }
  } catch (error) {
    if (error instanceof HttpError && error.status === 401) {
      return {
        status: 'unauthenticated',
      }
    }

    return {
      status: 'error',
      error,
    }
  }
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
      const nextState = await readSession(controller.signal)

      if (!controller.signal.aborted) {
        updateState(nextState)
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

  const startOperation = useCallback(
    (
      nextOperation: Exclude<AuthOperation, 'idle'>,
      allowedStatuses: readonly AuthState['status'][],
    ): AbortController => {
      if (!mountedRef.current) {
        throw new Error('Authentication provider is not active')
      }

      if (activeOperation.current !== null) {
        throw new Error('An authentication operation is already in progress')
      }

      if (!allowedStatuses.includes(stateRef.current.status)) {
        throw new Error('Authentication operation is not allowed in the current state')
      }

      const controller = new AbortController()

      activeOperation.current = controller
      setOperation(nextOperation)

      return controller
    },
    [],
  )

  const finishOperation = useCallback((controller: AbortController): void => {
    if (activeOperation.current === controller) {
      activeOperation.current = null
      setOperation('idle')
    }
  }, [])

  async function login(credentials: LoginCredentials): Promise<void> {
    const controller = startOperation('logging-in', ['unauthenticated'])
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
    const controller = startOperation('logging-out', ['authenticated'])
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

  const refreshSession = useCallback(async (): Promise<void> => {
    const controller = startOperation('refreshing', ['authenticated', 'unauthenticated', 'error'])

    try {
      const nextState = await readSession(controller.signal)

      controller.signal.throwIfAborted()

      updateState(nextState)

      if (nextState.status === 'error') {
        throw nextState.error
      }
    } finally {
      finishOperation(controller)
    }
  }, [finishOperation, startOperation, updateState])

  useEffect(() => {
    function handleVisibilityChange(): void {
      if (
        document.visibilityState !== 'visible' ||
        stateRef.current.status !== 'authenticated' ||
        activeOperation.current !== null
      ) {
        return
      }

      void refreshSession().catch(() => {
        // The authentication provider preserves the indeterminate session state.
      })
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [refreshSession])

  return (
    <AuthContext.Provider value={{ state, operation, login, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  )
}
