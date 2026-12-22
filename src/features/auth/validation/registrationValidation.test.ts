import { describe, expect, it } from 'vitest'
import { validateRegistrationForm, type RegistrationFormValues } from './registrationValidation'

const validValues: RegistrationFormValues = {
  username: 'reader',
  email: 'reader@example.com',
  displayName: 'Metopa Reader',
  password: 'StrongPassword123!',
  confirmPassword: 'StrongPassword123!',
}

function validate(overrides: Partial<RegistrationFormValues> = {}) {
  return validateRegistrationForm({
    ...validValues,
    ...overrides,
  })
}

describe('Registration form validation', () => {
  it('accepts valid registration data', () => {
    expect(validate()).toEqual({})
  })

  it('reports all missing required fields', () => {
    expect(
      validateRegistrationForm({
        username: '',
        email: '',
        displayName: '',
        password: '',
        confirmPassword: '',
      }),
    ).toEqual({
      username: 'Informe o nome de usuário.',
      email: 'Informe o e-mail.',
      displayName: 'Informe o nome de exibição.',
      password: 'Informe a senha.',
      confirmPassword: 'Confirme a senha.',
    })
  })

  describe('username', () => {
    it.each(['', '   ', '\u2003\u3000'])('rejects blank usernames: %j', (username) => {
      expect(validate({ username }).username).toBe('Informe o nome de usuário.')
    })

    it.each(['ab', 'a'.repeat(51)])(
      'rejects usernames outside the length limits: %j',
      (username) => {
        expect(validate({ username }).username).toBe(
          'O nome de usuário deve ter entre 3 e 50 caracteres.',
        )
      },
    )

    it.each(['abc', 'a'.repeat(50)])('accepts username length boundaries: %j', (username) => {
      expect(validate({ username })).toEqual({})
    })

    it('validates username length after trimming identification whitespace', () => {
      expect(validate({ username: '  abc  ' })).toEqual({})

      expect(validate({ username: '  ab  ' }).username).toBe(
        'O nome de usuário deve ter entre 3 e 50 caracteres.',
      )
    })

    it('validates username length after lowercase conversion', () => {
      expect(validate({ username: '\u0130'.repeat(25) })).toEqual({})

      expect(validate({ username: '\u0130'.repeat(26) }).username).toBe(
        'O nome de usuário deve ter entre 3 e 50 caracteres.',
      )
    })
  })

  describe('email', () => {
    it.each(['', '   ', '\u2003'])('rejects blank email addresses: %j', (email) => {
      expect(validate({ email }).email).toBe('Informe o e-mail.')
    })

    it.each(['reader', '@example.com', 'reader@'])(
      'rejects email addresses without the basic required structure: %j',
      (email) => {
        expect(validate({ email }).email).toBe('Informe um e-mail válido.')
      },
    )

    it('accepts email addresses after identification normalization', () => {
      expect(validate({ email: '  READER@EXAMPLE.COM  ' })).toEqual({})
    })

    it('accepts email addresses at the maximum length', () => {
      const email =
        'a@' + 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.' + 'd'.repeat(63) + '.' + 'e'.repeat(60)

      expect(email).toHaveLength(254)
      expect(validate({ email })).toEqual({})
    })

    it('rejects email addresses exceeding the maximum length', () => {
      const email =
        'a@' + 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.' + 'd'.repeat(63) + '.' + 'e'.repeat(61)

      expect(email).toHaveLength(255)
      expect(validate({ email }).email).toBe('O e-mail deve ter no máximo 254 caracteres.')
    })
  })

  describe('display name', () => {
    it.each(['', '   ', '\u2003'])('rejects blank display names: %j', (displayName) => {
      expect(validate({ displayName }).displayName).toBe('Informe o nome de exibição.')
    })

    it('accepts a display name containing one character', () => {
      expect(validate({ displayName: 'A' })).toEqual({})
    })

    it('accepts a display name at the maximum length', () => {
      expect(validate({ displayName: 'a'.repeat(100) })).toEqual({})
    })

    it('validates display name length after trimming identification whitespace', () => {
      expect(validate({ displayName: `  ${'a'.repeat(100)}  ` })).toEqual({})
    })

    it('rejects a display name exceeding the maximum length', () => {
      expect(validate({ displayName: 'a'.repeat(101) }).displayName).toBe(
        'O nome de exibição deve ter no máximo 100 caracteres.',
      )
    })
  })

  describe('password', () => {
    it.each(['', ' '.repeat(12), '\u2003'.repeat(12), '\t'.repeat(12)])(
      'rejects blank passwords: %j',
      (password) => {
        expect(validate({ password, confirmPassword: password }).password).toBe('Informe a senha.')
      },
    )

    it.each(['a'.repeat(11), 'a'.repeat(129), '😀'.repeat(65)])(
      'rejects passwords outside the UTF-16 length limits: %j',
      (password) => {
        expect(validate({ password, confirmPassword: password }).password).toBe(
          'A senha deve ter entre 12 e 128 caracteres.',
        )
      },
    )

    it.each([
      { description: '12 ASCII characters', password: 'a'.repeat(12) },
      { description: '128 ASCII characters', password: 'a'.repeat(128) },
      { description: '128 multibyte characters', password: 'é'.repeat(128) },
      { description: '64 supplementary Unicode characters', password: '😀'.repeat(64) },
      { description: 'decomposed Unicode characters', password: 'e\u0301'.repeat(64) },
      { description: 'leading and trailing spaces', password: ` ${'a'.repeat(10)} ` },
      { description: 'special characters', password: '^&+=!@#$%*()' },
      { description: 'non-breaking spaces', password: '\u00a0'.repeat(12) },
    ])('accepts passwords containing $description', ({ password }) => {
      expect(validate({ password, confirmPassword: password })).toEqual({})
    })
  })

  describe('password confirmation', () => {
    it('requires password confirmation', () => {
      expect(validate({ confirmPassword: '' }).confirmPassword).toBe('Confirme a senha.')
    })

    it('rejects passwords that do not match', () => {
      expect(validate({ confirmPassword: 'DifferentPassword123!' }).confirmPassword).toBe(
        'As senhas não coincidem.',
      )
    })

    it('compares passwords without trimming whitespace', () => {
      expect(
        validate({
          password: ' StrongPassword123! ',
          confirmPassword: 'StrongPassword123!',
        }).confirmPassword,
      ).toBe('As senhas não coincidem.')
    })

    it('compares passwords without lowercase conversion', () => {
      expect(
        validate({ confirmPassword: validValues.password.toLowerCase() }).confirmPassword,
      ).toBe('As senhas não coincidem.')
    })

    it('compares passwords without Unicode normalization', () => {
      expect(
        validate({
          password: 'é'.repeat(12),
          confirmPassword: 'e\u0301'.repeat(12),
        }).confirmPassword,
      ).toBe('As senhas não coincidem.')
    })
  })

  it('does not modify the original form values', () => {
    const values = Object.freeze({
      username: '  READER  ',
      email: '  READER@EXAMPLE.COM  ',
      displayName: '  Metopa Reader  ',
      password: ' StrongPassword123! ',
      confirmPassword: ' StrongPassword123! ',
    })

    expect(validateRegistrationForm(values)).toEqual({})

    expect(values).toEqual({
      username: '  READER  ',
      email: '  READER@EXAMPLE.COM  ',
      displayName: '  Metopa Reader  ',
      password: ' StrongPassword123! ',
      confirmPassword: ' StrongPassword123! ',
    })
  })
})
