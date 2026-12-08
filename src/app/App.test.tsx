import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  afterEach(() => {
    window.localStorage.clear()
    window.history.replaceState(null, '', '/')
  })

  it('renders the Metopa heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Metopa' })).toBeInTheDocument()
  })

  it('renders the platform description', () => {
    render(<App />)

    expect(
      screen.getByText('Plataforma de publicação e leitura de narrativas visuais.'),
    ).toBeInTheDocument()
  })

  it('preserves the selected theme when navigating between layouts', async () => {
    window.localStorage.setItem('metopa.theme', 'system')

    const user = userEvent.setup()

    render(<App />)

    const themeSelector = screen.getByRole('combobox', { name: 'Tema' })

    expect(themeSelector).toHaveValue('system')

    await user.selectOptions(themeSelector, 'dark')

    expect(themeSelector).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')

    await user.click(screen.getByRole('link', { name: 'Studio' }))

    expect(
      await screen.findByRole('heading', { name: 'Creator Studio', level: 1 }),
    ).toBeInTheDocument()

    expect(screen.getByRole('combobox', { name: 'Tema' })).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Metopa', level: 1 })).toBeInTheDocument()

    expect(screen.getByRole('combobox', { name: 'Tema' })).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')
  })
})
