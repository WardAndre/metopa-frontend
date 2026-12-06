import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from '../../shared/theme/themeContext'
import ThemeProvider from './ThemeProvider'

const STORAGE_KEY = 'metopa.theme'

function mockSystemTheme(initialDark = false) {
  let matches = initialDark

  const target = new EventTarget()

  const addEventListener = vi.fn((type: string, listener: EventListenerOrEventListenerObject) => {
    target.addEventListener(type, listener)
  })

  const removeEventListener = vi.fn(
    (type: string, listener: EventListenerOrEventListenerObject) => {
      target.removeEventListener(type, listener)
    },
  )

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      get matches() {
        return matches
      },
      addEventListener,
      removeEventListener,
    })),
  )

  function change(dark: boolean) {
    matches = dark
    target.dispatchEvent(new Event('change'))
  }

  return {
    change,
    addEventListener,
    removeEventListener,
  }
}

function renderTheme() {
  return renderHook(() => useTheme(), {
    wrapper: ThemeProvider,
  })
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    mockSystemTheme()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()

    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it.each([
    [false, 'light'],
    [true, 'dark'],
  ] as const)(
    'resolves the default system preference when dark is %s',
    (systemDark, expectedTheme) => {
      mockSystemTheme(systemDark)

      const { result } = renderTheme()

      expect(result.current.preference).toBe('system')
      expect(result.current.resolvedTheme).toBe(expectedTheme)

      expect(document.documentElement).toHaveAttribute('data-theme', expectedTheme)
    },
  )

  it.each(['light', 'dark'] as const)('restores the persisted %s preference', (preference) => {
    mockSystemTheme(preference === 'light')

    window.localStorage.setItem(STORAGE_KEY, preference)

    const { result } = renderTheme()

    expect(result.current.preference).toBe(preference)
    expect(result.current.resolvedTheme).toBe(preference)

    expect(document.documentElement).toHaveAttribute('data-theme', preference)
  })

  it('restores the persisted system preference', () => {
    mockSystemTheme(true)

    window.localStorage.setItem(STORAGE_KEY, 'system')

    const { result } = renderTheme()

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('dark')
  })

  it('falls back to system when the persisted preference is invalid', () => {
    window.localStorage.setItem(STORAGE_KEY, 'invalid')

    const { result } = renderTheme()

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('light')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('system')
  })

  it('follows system preference changes', () => {
    const system = mockSystemTheme(false)

    const { result } = renderTheme()

    act(() => {
      system.change(true)
    })

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('dark')

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('system')

    act(() => {
      system.change(false)
    })

    expect(result.current.resolvedTheme).toBe('light')
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })

  it('preserves an explicit preference when the system preference changes', () => {
    const system = mockSystemTheme(false)

    const { result } = renderTheme()

    act(() => {
      result.current.setPreference('light')
    })

    act(() => {
      system.change(true)
    })

    expect(result.current.preference).toBe('light')
    expect(result.current.resolvedTheme).toBe('light')

    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('light')
  })

  it('persists explicit theme selections and restores them after remounting', () => {
    const { result, unmount } = renderTheme()

    act(() => {
      result.current.setPreference('dark')
    })

    expect(result.current.preference).toBe('dark')
    expect(result.current.resolvedTheme).toBe('dark')

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')

    unmount()

    const restored = renderTheme()

    expect(restored.result.current.preference).toBe('dark')
    expect(restored.result.current.resolvedTheme).toBe('dark')
  })

  it('returns to the current system theme when system is selected', () => {
    mockSystemTheme(true)

    const { result } = renderTheme()

    act(() => {
      result.current.setPreference('light')
    })

    expect(result.current.resolvedTheme).toBe('light')

    act(() => {
      result.current.setPreference('system')
    })

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('dark')

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('system')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })

  it('falls back to system when browser storage cannot be read', () => {
    mockSystemTheme(true)

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage unavailable', 'SecurityError')
    })

    const { result } = renderTheme()

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('dark')
  })

  it('allows theme selection when browser storage cannot be written', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage unavailable', 'SecurityError')
    })

    const { result } = renderTheme()

    act(() => {
      result.current.setPreference('dark')
    })

    expect(result.current.preference).toBe('dark')
    expect(result.current.resolvedTheme).toBe('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })

  it('falls back to light when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined)

    const { result } = renderTheme()

    expect(result.current.preference).toBe('system')
    expect(result.current.resolvedTheme).toBe('light')
  })

  it('removes the system theme listener and document theme on unmount', () => {
    const system = mockSystemTheme()

    const { unmount } = renderTheme()

    expect(system.addEventListener).toHaveBeenCalledWith('change', expect.any(Function))

    unmount()

    expect(system.removeEventListener.mock.calls).toEqual(system.addEventListener.mock.calls)

    expect(document.documentElement).not.toHaveAttribute('data-theme')
  })

  it('restores the previous document theme on unmount', () => {
    document.documentElement.setAttribute('data-theme', 'dark')

    const { unmount } = renderTheme()

    expect(document.documentElement).toHaveAttribute('data-theme', 'light')

    unmount()

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })

  it('rejects theme context access outside the provider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within a ThemeProvider',
    )
  })
})
