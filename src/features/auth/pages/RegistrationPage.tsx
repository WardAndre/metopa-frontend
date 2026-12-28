import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuth } from '../authContext'
import { registerUser } from '../api/registrationApi'
import {
  validateRegistrationForm,
  type RegistrationFieldErrors,
  type RegistrationFormValues,
} from '../validation/registrationValidation'
import { HttpError } from '../../../shared/api/httpError'
import Button from '../../../shared/ui/Button/Button'
import ErrorState from '../../../shared/ui/ErrorState/ErrorState'
import Input from '../../../shared/ui/Input/Input'
import styles from './RegistrationPage.module.css'
import { readReturnDestination } from '../navigation/returnDestination'

const INITIAL_VALUES: RegistrationFormValues = {
  username: '',
  email: '',
  displayName: '',
  password: '',
  confirmPassword: '',
}

const FIELD_ORDER: readonly (keyof RegistrationFormValues)[] = [
  'username',
  'email',
  'displayName',
  'password',
  'confirmPassword',
]

function getRegistrationErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 400) {
      return 'Os dados informados são inválidos. Verifique os campos e tente novamente.'
    }

    if (error.status === 403) {
      return 'A solicitação de cadastro foi recusada. Tente novamente.'
    }

    if (error.status === 409) {
      return 'O nome de usuário ou o e-mail informado já está em uso.'
    }
  }

  return 'Não foi possível confirmar a criação da conta. Antes de tentar novamente, verifique se consegue entrar.'
}

export default function RegistrationPage() {
  const { state, operation, refreshSession } = useAuth()

  const navigationState: unknown = useLocation().state
  const returnTo = readReturnDestination(navigationState)

  const [values, setValues] = useState<RegistrationFormValues>(INITIAL_VALUES)
  const [fieldErrors, setFieldErrors] = useState<RegistrationFieldErrors>({})
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [registrationSucceeded, setRegistrationSucceeded] = useState(false)

  const usernameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const displayNameRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const confirmPasswordRef = useRef<HTMLInputElement>(null)

  const activeRequest = useRef<AbortController | null>(null)

  const isDisabled = operation !== 'idle' || isSubmitting

  useEffect(() => {
    document.title = 'Criar conta | Metopa'

    return () => {
      activeRequest.current?.abort()
      activeRequest.current = null
    }
  }, [])

  function updateField(field: keyof RegistrationFormValues, value: string): void {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }))

    setFieldErrors((previous) => ({
      ...previous,
      [field]: undefined,
      ...(field === 'password' ? { confirmPassword: undefined } : {}),
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()

    if (state.status !== 'unauthenticated' || isDisabled || activeRequest.current !== null) {
      return
    }

    const errors = validateRegistrationForm(values)

    setFieldErrors(errors)
    setSubmissionError(null)

    const firstInvalidField = FIELD_ORDER.find((field) => errors[field] !== undefined)

    if (firstInvalidField !== undefined) {
      const fieldRefs = {
        username: usernameRef,
        email: emailRef,
        displayName: displayNameRef,
        password: passwordRef,
        confirmPassword: confirmPasswordRef,
      }

      fieldRefs[firstInvalidField].current?.focus()

      return
    }

    const request = {
      username: values.username,
      email: values.email,
      displayName: values.displayName,
      password: values.password,
    }

    const controller = new AbortController()

    activeRequest.current = controller

    setIsSubmitting(true)

    setValues((previous) => ({
      ...previous,
      password: '',
      confirmPassword: '',
    }))

    try {
      await registerUser(request, controller.signal)

      if (!controller.signal.aborted) {
        setRegistrationSucceeded(true)
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setSubmissionError(getRegistrationErrorMessage(error))
      }
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null

        setIsSubmitting(false)
      }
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

  if (registrationSucceeded) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          registrationSucceeded: true,
          ...(returnTo === null ? {} : { returnTo }),
        }}
      />
    )
  }

  return (
    <section className={styles.page} aria-labelledby="registration-heading">
      <h1 id="registration-heading" className={styles.heading}>
        Criar conta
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
          aria-labelledby="registration-heading"
          noValidate
          onSubmit={handleSubmit}
        >
          <Input
            ref={usernameRef}
            name="username"
            label="Nome de usuário"
            description="De 3 a 50 caracteres."
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            disabled={isDisabled}
            value={values.username}
            error={fieldErrors.username}
            onChange={(event) => updateField('username', event.target.value)}
          />

          <Input
            ref={emailRef}
            name="email"
            label="E-mail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            disabled={isDisabled}
            value={values.email}
            error={fieldErrors.email}
            onChange={(event) => updateField('email', event.target.value)}
          />

          <Input
            ref={displayNameRef}
            name="displayName"
            label="Nome de exibição"
            autoComplete="nickname"
            required
            disabled={isDisabled}
            value={values.displayName}
            error={fieldErrors.displayName}
            onChange={(event) => updateField('displayName', event.target.value)}
          />

          <Input
            ref={passwordRef}
            name="password"
            label="Senha"
            description="De 12 a 128 caracteres."
            type="password"
            autoComplete="new-password"
            required
            disabled={isDisabled}
            value={values.password}
            error={fieldErrors.password}
            onChange={(event) => updateField('password', event.target.value)}
          />

          <Input
            ref={confirmPasswordRef}
            name="confirmPassword"
            label="Confirme a senha"
            type="password"
            autoComplete="new-password"
            required
            disabled={isDisabled}
            value={values.confirmPassword}
            error={fieldErrors.confirmPassword}
            onChange={(event) => updateField('confirmPassword', event.target.value)}
          />

          {submissionError && (
            <ErrorState title="Não foi possível criar a conta" message={submissionError} />
          )}

          <Button type="submit" disabled={isDisabled} isLoading={isSubmitting}>
            Criar conta
          </Button>

          <Link to="/login" state={returnTo === null ? undefined : { returnTo }}>
            Já tenho uma conta
          </Link>
        </form>
      )}
    </section>
  )
}
