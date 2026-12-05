import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import ReaderLayout from './ReaderLayout'

function renderLayout(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route element={<ReaderLayout />}>
          <Route path="read" element={<h1>Public reader content</h1>} />
          <Route path="preview" element={<h1>Creator preview content</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('ReaderLayout', () => {
  it('renders reader content inside the main region', () => {
    renderLayout('/read')

    const main = screen.getByRole('main')

    expect(within(main).getByRole('heading', { name: 'Public reader content' })).toBeInTheDocument()
  })

  it('supports reuse for creator preview content', () => {
    renderLayout('/preview')

    const main = screen.getByRole('main')

    expect(
      within(main).getByRole('heading', { name: 'Creator preview content' }),
    ).toBeInTheDocument()
  })
})
