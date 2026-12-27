import { useEffect, useRef } from 'react'
import { Link, Navigate, Outlet } from 'react-router'
import { useAuth } from '../../features/auth/authContext'
import Button from '../../shared/ui/Button/Button'
import ErrorState from '../../shared/ui/ErrorState/ErrorState'
import LoadingIndicator from '../../shared/ui/LoadingIndicator/LoadingIndicator'

export default function RequireAuthentication() {
  const { state, operation, refreshSession } = useAuth()
  const previousStatus = useRef(state.status)

  useEffect(() => {
    if (state.status === 'checking') {
      document.title = 'Verificando sessão | Metopa'
    } else if (state.status === 'error') {
      document.title = 'Não foi possível verificar a sessão | Metopa'
    } else if (
      state.status === 'authenticated' &&
      (previousStatus.current === 'checking' || previousStatus.current === 'error')
    ) {
      document.getElementById('main-content')?.focus()
    }

    previousStatus.current = state.status
  }, [state.status])

  async function handleRetrySession(): Promise<void> {
    try {
      await refreshSession()
    } catch {
      // The authentication provider preserves the indeterminate session state.
    }
  }

  if (state.status === 'authenticated') {
    return <Outlet />
  }

  if (state.status === 'unauthenticated') {
    return <Navigate to="/login" replace />
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Verificação da sessão</h1>

      {state.status === 'checking' ? (
        <LoadingIndicator message="Verificando sessão…" />
      ) : (
        <>
          <ErrorState
            title="Não foi possível verificar a sessão"
            message="Verifique a conexão e tente novamente."
          />

          <Button
            disabled={operation !== 'idle'}
            isLoading={operation === 'refreshing'}
            onClick={handleRetrySession}
          >
            Tentar novamente
          </Button>
        </>
      )}

      <Link to="/">Voltar ao início</Link>
    </main>
  )
}
