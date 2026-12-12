import { describe, expect, it } from 'vitest'
import { HttpError } from './httpError'

describe('HttpError', () => {
  it('preserves the HTTP status and recognized Problem Details properties', () => {
    const error = new HttpError(403, {
      type: 'about:blank',
      title: 'Access denied',
      status: 401,
      detail: 'Access to this resource is not permitted.',
      instance: '/api/admin/example',
      internalValue: 'unexpected property',
    })

    expect(error).toBeInstanceOf(Error)
    expect(error.name).toBe('HttpError')
    expect(error.message).toBe('HTTP request failed (403)')
    expect(error.status).toBe(403)

    expect(error.problem).toEqual({
      type: 'about:blank',
      title: 'Access denied',
      status: 401,
      detail: 'Access to this resource is not permitted.',
      instance: '/api/admin/example',
    })
  })

  it('supports partial Problem Details representations', () => {
    const error = new HttpError(401, {
      title: 'Authentication required',
      detail: 'Authentication is required to access this resource.',
      status: 'invalid status',
    })

    expect(error.problem).toEqual({
      title: 'Authentication required',
      detail: 'Authentication is required to access this resource.',
    })
  })

  it.each([
    { description: 'null', payload: null },
    { description: 'undefined', payload: undefined },
    { description: 'an array', payload: [] },
    { description: 'a string', payload: 'unexpected content' },
    { description: 'a number', payload: 42 },
    {
      description: 'an object with invalid properties',
      payload: {
        title: 42,
        detail: null,
        status: '401',
      },
    },
  ])('ignores invalid Problem Details payloads: $description', ({ payload }) => {
    const error = new HttpError(500, payload)

    expect(error.status).toBe(500)
    expect(error.problem).toBeUndefined()
  })
})
