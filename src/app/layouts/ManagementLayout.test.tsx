import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import ManagementLayout from './ManagementLayout'

function renderLayout(initialPath = '/studio') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/" element={<h1>Home content</h1>} />

        <Route element={<ManagementLayout section="studio" />}>
          <Route path="studio" element={<h1>Studio content</h1>} />
          <Route path="studio/works/example" element={<h1>Work content</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('ManagementLayout', () => {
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
  })

  it('renders the matched child route inside the main content', () => {
    renderLayout('/studio/works/example')

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Work content',
      }),
    ).toBeInTheDocument()
  })

  it('keeps the studio navigation active on nested routes', () => {
    renderLayout('/studio/works/example')

    expect(screen.getByRole('link', { name: 'Studio' })).toHaveAttribute('aria-current', 'page')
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
})
