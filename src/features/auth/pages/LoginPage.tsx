import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuth } from '../authContext'
import { HttpError } from '../../../shared/api/httpError'
import Button from '../../../shared/ui/Button/Button'
import ErrorState from '../../../shared/ui/ErrorState/ErrorState'
import Input from '../../../shared/ui/Input/Input'
import styles from './LoginPage.module.css'
import { readReturnDestination } from '../navigation/returnDestination'

type FieldErrors = {
  username?: string
  password?: string
}

function getLoginErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 401) {
      return 'Não foi possível confirmar a autenticação. Verifique seus dados e tente novamente.'
    }

    if (error.status === 403) {
      return 'A solicitação de autenticação foi recusada. Tente novamente.'
    }
  }

  return 'Não foi possível concluir a autenticação. Tente novamente.'
}

export default function LoginPage() {
  const { state, operation, login, refreshSession } = useAuth()

  const navigationState: unknown = useLocation().state

  const returnTo = readReturnDestination(navigationState)

  const registrationSucceeded =
    typeof navigationState === 'object' &&
    navigationState !== null &&
    'registrationSucceeded' in navigationState &&
    navigationState.registrationSucceeded === true

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [submissionError, setSubmissionError] = useState<string | null>(null)

  const usernameRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const isSubmitting = operation === 'logging-in'
  const isDisabled = operation !== 'idle'

  useEffect(() => {
    document.title = 'Entrar | Metopa'
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()

    if (state.status !== 'unauthenticated' || isDisabled) {
      return
    }

    const errors: FieldErrors = {}

    if (username.trim().length === 0) {
      errors.username = 'Informe o nome de usuário.'
    }

    if (password.length === 0) {
      errors.password = 'Informe a senha.'
    }

    setFieldErrors(errors)
    setSubmissionError(null)

    if (errors.username) {
      usernameRef.current?.focus()

      return
    }

    if (errors.password) {
      passwordRef.current?.focus()

      return
    }

    const credentials = {
      username,
      password,
    }

    setPassword('')

    try {
      await login(credentials)
    } catch (error) {
      setSubmissionError(getLoginErrorMessage(error))
    }
  }

  async function handleRetrySession(): Promise<void> {
    if (isDisabled) {
      return
    }

    setFieldErrors({})
    setSubmissionError(null)

    try {
      await refreshSession()
    } catch {
      // The authentication provider preserves the indeterminate session state.
    }
  }

  if (state.status === 'authenticated') {
    return <Navigate to={returnTo ?? '/'} replace />
  }

  return (
    <section className={styles.page} aria-labelledby="login-heading">
      <h1 id="login-heading" className={styles.heading}>
        Entrar
      </h1>

      {state.status === 'checking' && <p role="status">Verificando sessão…</p>}

      {state.status === 'error' && (
        <>
          <ErrorState
            title="Não foi possível verificar a sessão"
            message="Verifique a conexão e tente novamente."
          />

          <Button
            disabled={isDisabled}
            isLoading={operation === 'refreshing'}
            onClick={handleRetrySession}
          >
            Tentar novamente
          </Button>
        </>
      )}

      {state.status === 'unauthenticated' && (
        <form
          className={styles.form}
          aria-labelledby="login-heading"
          noValidate
          onSubmit={handleSubmit}
        >
          {registrationSucceeded && (
            <p role="status">Conta criada com sucesso. Entre para continuar.</p>
          )}
          <Input
            ref={usernameRef}
            name="username"
            label="Nome de usuário"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            disabled={isDisabled}
            value={username}
            error={fieldErrors.username}
            onChange={(event) => {
              setUsername(event.target.value)
              setFieldErrors((previous) => ({
                ...previous,
                username: undefined,
              }))
            }}
          />

          <Input
            ref={passwordRef}
            name="password"
            label="Senha"
            type="password"
            autoComplete="current-password"
            required
            disabled={isDisabled}
            value={password}
            error={fieldErrors.password}
            onChange={(event) => {
              setPassword(event.target.value)
              setFieldErrors((previous) => ({
                ...previous,
                password: undefined,
              }))
            }}
          />

          {submissionError && (
            <ErrorState title="Não foi possível entrar" message={submissionError} />
          )}

          <Button type="submit" disabled={isDisabled} isLoading={isSubmitting}>
            Entrar
          </Button>

          <Link to="/register" state={returnTo === null ? undefined : { returnTo }}>
            Criar uma conta
          </Link>
        </form>
      )}
    </section>
  )
}
