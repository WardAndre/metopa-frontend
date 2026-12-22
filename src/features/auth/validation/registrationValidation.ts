import type { RegistrationRequest } from '../api/registrationApi'

export type RegistrationFormValues = RegistrationRequest & {
  confirmPassword: string
}

export type RegistrationFieldErrors = Partial<Record<keyof RegistrationFormValues, string>>

function trimIdentification(value: string): string {
  let start = 0
  let end = value.length

  while (start < end && value.charCodeAt(start) <= 0x0020) {
    start += 1
  }

  while (end > start && value.charCodeAt(end - 1) <= 0x0020) {
    end -= 1
  }

  return value.slice(start, end)
}

function isBlank(value: string): boolean {
  return [...value].every((character) => {
    const code = character.charCodeAt(0)

    return (
      (code >= 0x0009 && code <= 0x000d) ||
      (code >= 0x001c && code <= 0x0020) ||
      code === 0x1680 ||
      (code >= 0x2000 && code <= 0x2006) ||
      (code >= 0x2008 && code <= 0x200a) ||
      code === 0x2028 ||
      code === 0x2029 ||
      code === 0x205f ||
      code === 0x3000
    )
  })
}

function hasBasicEmailStructure(email: string): boolean {
  const separator = email.lastIndexOf('@')

  return separator > 0 && separator < email.length - 1
}

export function validateRegistrationForm(values: RegistrationFormValues): RegistrationFieldErrors {
  const errors: RegistrationFieldErrors = {}

  const username = trimIdentification(values.username).toLowerCase()
  const email = trimIdentification(values.email).toLowerCase()
  const displayName = trimIdentification(values.displayName)

  if (isBlank(username)) {
    errors.username = 'Informe o nome de usuário.'
  } else if (username.length < 3 || username.length > 50) {
    errors.username = 'O nome de usuário deve ter entre 3 e 50 caracteres.'
  }

  if (isBlank(email)) {
    errors.email = 'Informe o e-mail.'
  } else if (email.length > 254) {
    errors.email = 'O e-mail deve ter no máximo 254 caracteres.'
  } else if (!hasBasicEmailStructure(email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (isBlank(displayName)) {
    errors.displayName = 'Informe o nome de exibição.'
  } else if (displayName.length > 100) {
    errors.displayName = 'O nome de exibição deve ter no máximo 100 caracteres.'
  }

  if (isBlank(values.password)) {
    errors.password = 'Informe a senha.'
  } else if (values.password.length < 12 || values.password.length > 128) {
    errors.password = 'A senha deve ter entre 12 e 128 caracteres.'
  }

  if (values.confirmPassword.length === 0) {
    errors.confirmPassword = 'Confirme a senha.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'As senhas não coincidem.'
  }

  return errors
}
