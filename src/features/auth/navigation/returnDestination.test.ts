import { describe, expect, it } from 'vitest'
import { readReturnDestination, validateReturnDestination } from './returnDestination'

describe('Authentication return destination', () => {
  describe('valid protected destinations', () => {
    it.each([
      '/library',
      '/studio',
      '/studio/works/new',
      '/studio/works/work-123',
      '/studio/works/work-123/edit',
      '/studio/works/work-123/installments/installment-456',
      '/studio/works/work-123/installments/installment-456/preview',
      '/admin/moderation',
    ])('accepts the protected destination %s', (destination) => {
      expect(validateReturnDestination(destination)).toBe(destination)
    })

    it.each([
      '/library?page=2',
      '/library#favorites',
      '/library?page=2#favorites',
      '/studio/works/work-123/edit?tab=metadata#description',
      '/library?filter=visual%20novel',
      '/library?reference=https%3A%2F%2Fexample.com',
      '/library#section%20one',
      '/library/',
    ])('preserves the original destination %s', (destination) => {
      expect(validateReturnDestination(destination)).toBe(destination)
    })

    it('accepts UUID identifiers in protected route parameters', () => {
      const destination = '/studio/works/7cf3eb23-40c9-49cb-92e7-93c8e509e6bd/edit'

      expect(validateReturnDestination(destination)).toBe(destination)
    })
  })

  describe('invalid destination values', () => {
    it.each([[undefined], [null], [false], [123], [{}], [[]], [['library']]])(
      'rejects non-string destination values: %j',
      (destination) => {
        expect(validateReturnDestination(destination)).toBeNull()
      },
    )

    it.each(['', ' ', 'library', './library', '../library'])(
      'rejects invalid relative destinations: %s',
      (destination) => {
        expect(validateReturnDestination(destination)).toBeNull()
      },
    )
  })

  describe('external and ambiguous destinations', () => {
    it.each([
      'https://example.com/library',
      'http://example.com/library',
      '//example.com/library',
      '///example.com/library',
      'https://metopa.invalid/library',
      'javascript:alert(1)',
      '/\\example.com/library',
      '/studio\\works\\work-123',
      '/studio//works/work-123',
      '/studio/works/../library',
      '/studio/works/./edit',
      '/studio/works/%2e%2e/edit',
      '/studio/works/%2Fexample.com/edit',
      '/studio/works/%5Cexample.com/edit',
      '/studio/works/%252Fexample.com/edit',
      '/studio/works/%00/edit',
      '/studio/works/%0A/edit',
      '/studio/works/%ZZ/edit',
      '/library\n',
      '/library\t',
    ])('rejects unsafe destinations: %s', (destination) => {
      expect(validateReturnDestination(destination)).toBeNull()
    })
  })

  describe('destinations outside the protected routes', () => {
    it.each([
      '/',
      '/login',
      '/login?next=/library',
      '/register',
      '/register#form',
      '/api/auth/me',
      '/api/users',
      '/works/work-123',
      '/works/work-123/read/installment-456',
      '/unknown',
      '/library-extra',
      '/library/unknown',
      '/studio/unknown',
      '/admin/unknown',
    ])('rejects destinations outside the allowlist: %s', (destination) => {
      expect(validateReturnDestination(destination)).toBeNull()
    })
  })

  describe('navigation state', () => {
    it('reads a valid return destination from navigation state', () => {
      expect(
        readReturnDestination({
          returnTo: '/library?page=2#favorites',
        }),
      ).toBe('/library?page=2#favorites')
    })

    it('preserves compatibility with registration confirmation state', () => {
      expect(
        readReturnDestination({
          registrationSucceeded: true,
          returnTo: '/studio',
        }),
      ).toBe('/studio')
    })

    it.each([
      [undefined],
      [null],
      [false],
      [123],
      ['/library'],
      [[]],
      [{}],
      [{ registrationSucceeded: true }],
      [{ returnTo: null }],
      [{ returnTo: 123 }],
      [{ returnTo: 'https://example.com' }],
      [{ returnTo: '/login' }],
    ])('rejects missing or invalid navigation state: %j', (state) => {
      expect(readReturnDestination(state)).toBeNull()
    })
  })
})
