import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ThemeContext, type ThemePreference } from './themeContext'
import ThemeSelector from './ThemeSelector'

function renderSelector(preference: ThemePreference = 'system') {
  const setPreference = vi.fn()

  render(
    <ThemeContext.Provider
      value={{
        preference,
        resolvedTheme: preference === 'system' ? 'light' : preference,
        setPreference,
      }}
    >
      <ThemeSelector />
    </ThemeContext.Provider>,
  )

  return { setPreference }
}

describe('ThemeSelector', () => {
  it('renders an accessible theme selector with all available preferences', () => {
    renderSelector()

    const selector = screen.getByRole('combobox', { name: 'Tema' })

    expect(selector).toHaveValue('system')

    expect(screen.getAllByRole('option')).toHaveLength(3)

    expect(screen.getByRole('option', { name: 'Sistema' })).toHaveValue('system')

    expect(screen.getByRole('option', { name: 'Claro' })).toHaveValue('light')

    expect(screen.getByRole('option', { name: 'Escuro' })).toHaveValue('dark')
  })

  it('displays the current explicit theme preference', () => {
    renderSelector('dark')

    expect(screen.getByRole('combobox', { name: 'Tema' })).toHaveValue('dark')
  })

  it.each([
    ['system', 'light'],
    ['system', 'dark'],
    ['dark', 'system'],
  ] as const)(
    'requests a preference change from %s to %s',
    async (initialPreference, nextPreference) => {
      const user = userEvent.setup()

      const { setPreference } = renderSelector(initialPreference)

      await user.selectOptions(screen.getByRole('combobox', { name: 'Tema' }), nextPreference)

      expect(setPreference).toHaveBeenCalledExactlyOnceWith(nextPreference)
    },
  )
})
