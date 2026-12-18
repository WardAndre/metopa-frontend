import { useState } from 'react'
import { NavLink } from 'react-router'
import { useAuth, type AuthOperation } from '../authContext'
import Button from '../../../shared/ui/Button/Button'
import styles from './AuthControls.module.css'

type AuthControlsProps = {
  showRegistration?: boolean
}

type AuthenticatedControlsProps = {
  username: string
  operation: AuthOperation
  logout: () => Promise<void>
}

function AuthenticatedControls({ username, operation, logout }: AuthenticatedControlsProps) {
  const [logoutFailed, setLogoutFailed] = useState(false)

  async function handleLogout(): Promise<void> {
    if (operation !== 'idle') {
      return
    }

    setLogoutFailed(false)

    try {
      await logout()
    } catch {
      setLogoutFailed(true)
    }
  }

  return (
    <>
      <span className={styles.username}>{username}</span>

      <Button
        variant="secondary"
        disabled={operation !== 'idle'}
        isLoading={operation === 'logging-out'}
        onClick={handleLogout}
      >
        Sair
      </Button>

      {logoutFailed && (
        <p className={styles.error} role="alert">
          Não foi possível sair. Tente novamente.
        </p>
      )}
    </>
  )
}

export default function AuthControls({ showRegistration = false }: AuthControlsProps) {
  const { state, operation, logout } = useAuth()

  return (
    <div className={styles.controls} role="group" aria-label="Autenticação">
      {state.status === 'checking' && (
        <span className={styles.status} role="status">
          Verificando sessão…
        </span>
      )}

      {state.status === 'unauthenticated' && (
        <>
          <NavLink to="/login">Entrar</NavLink>

          {showRegistration && <NavLink to="/register">Cadastrar</NavLink>}
        </>
      )}

      {state.status === 'authenticated' && (
        <AuthenticatedControls
          key={state.user.username}
          username={state.user.username}
          operation={operation}
          logout={logout}
        />
      )}

      {state.status === 'error' && (
        <span className={styles.status} role="status">
          Não foi possível verificar a sessão. Atualize a página.
        </span>
      )}
    </div>
  )
}
