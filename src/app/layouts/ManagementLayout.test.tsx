import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import ThemeProvider from '../providers/ThemeProvider'
import ManagementLayout from './ManagementLayout'
import styles from './ManagementLayout.module.css'
import type { AuthState } from '../../features/auth/authContext'
import AuthContextFixture from '../../test/AuthContextFixture'

function renderLayout(initialPath = '/studio', state?: AuthState) {
  return render(
    <AuthContextFixture state={state}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/" element={<h1>Home content</h1>} />

          <Route element={<ManagementLayout section="studio" />}>
            <Route path="studio" element={<h1>Studio content</h1>} />
            <Route path="studio/works/example" element={<h1>Work content</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContextFixture>,
    { wrapper: ThemeProvider },
  )
}

describe('ManagementLayout', () => {
  afterEach(() => {
    window.localStorage.clear()
  })

  it('renders the shared header and management navigation', () => {
    renderLayout()

    const header = screen.getByRole('banner')
    const navigation = screen.getByRole('navigation', {
      name: 'Navegação de gerenciamento',
    })

    expect(within(header).getByText('Metopa')).toBeInTheDocument()

    expect(within(header).getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute(
      'href',
      '/',
    )

    expect(within(navigation).getByRole('link', { name: 'Studio' })).toHaveAttribute(
      'href',
      '/studio',
    )

    expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

    expect(within(header).getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/login')

    expect(within(header).queryByRole('link', { name: 'Cadastrar' })).not.toBeInTheDocument()
  })

  it('renders the matched child route inside the main content', () => {
    renderLayout('/studio/works/example')

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Work content',
      }),
    ).toBeInTheDocument()
  })

  it('keeps the studio section highlighted on nested routes without marking it as the current page', () => {
    renderLayout('/studio/works/example')

    const studioLink = screen.getByRole('link', { name: 'Studio' })

    expect(studioLink).toHaveClass(styles.sectionActive)
    expect(studioLink).not.toHaveAttribute('aria-current')
  })

  it('navigates back to the home route', async () => {
    const user = userEvent.setup()

    renderLayout()

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Home content' })).toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
    ).not.toBeInTheDocument()
  })

  it('displays authentication controls for an authenticated user', () => {
    renderLayout('/studio', {
      status: 'authenticated',
      user: {
        username: 'reader',
        roles: ['USER'],
      },
    })

    const header = screen.getByRole('banner')

    expect(within(header).getByText('reader')).toBeInTheDocument()
    expect(within(header).getByRole('button', { name: 'Sair' })).toBeInTheDocument()

    expect(within(header).queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
  })
})
