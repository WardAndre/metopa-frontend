import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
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
})
