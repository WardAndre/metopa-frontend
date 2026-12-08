import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import {
  ThemeContext,
  type ResolvedTheme,
  type ThemePreference,
} from '../../shared/theme/themeContext'

const STORAGE_KEY = 'metopa.theme'
const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)'

type ThemeProviderProps = {
  children: ReactNode
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

function readThemePreference(): ThemePreference {
  try {
    const storedPreference = window.localStorage.getItem(STORAGE_KEY)

    return isThemePreference(storedPreference) ? storedPreference : 'system'
  } catch {
    return 'system'
  }
}

function persistThemePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    // Theme selection remains available when browser storage is unavailable.
  }
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia?.(SYSTEM_THEME_QUERY).matches ? 'dark' : 'light'
}

function subscribeToSystemTheme(onChange: () => void): () => void {
  const mediaQuery = window.matchMedia?.(SYSTEM_THEME_QUERY)

  if (!mediaQuery) {
    return () => undefined
  }

  mediaQuery.addEventListener('change', onChange)

  return () => {
    mediaQuery.removeEventListener('change', onChange)
  }
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [preference, setPreference] = useState<ThemePreference>(readThemePreference)

  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme)

  const resolvedTheme = preference === 'system' ? systemTheme : preference

  useLayoutEffect(() => {
    const root = document.documentElement
    const previousTheme = root.getAttribute('data-theme')

    root.setAttribute('data-theme', resolvedTheme)

    return () => {
      if (previousTheme === null) {
        root.removeAttribute('data-theme')
      } else {
        root.setAttribute('data-theme', previousTheme)
      }
    }
  }, [resolvedTheme])

  useEffect(() => {
    persistThemePreference(preference)
  }, [preference])

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme, setPreference }}>
      {children}
    </ThemeContext.Provider>
  )
}
