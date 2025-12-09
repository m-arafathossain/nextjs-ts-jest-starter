import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page', () => {
  beforeEach(() => render(<Home />))

  it('renders Next.js logo image', () => {
    const img = screen.getByAltText('Next.js logo')
    expect(img).toBeInTheDocument()
  })

  it('renders My Website link', () => {
    const link = screen.getByRole('link', { name: /My Website/i })
    expect(link).toHaveAttribute('href', 'https://mdadev.vercel.app/')
  })

  it('renders Github Profile link', () => {
    const link = screen.getByRole('link', { name: /Github Profile/i })
    expect(link).toHaveAttribute('href', 'https://github.com/muhammad-arafat')
  })
})
