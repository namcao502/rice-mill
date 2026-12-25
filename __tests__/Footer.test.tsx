import { render, screen } from '@testing-library/react'
import Footer from '../components/Footer'
import { footer } from '../lib/content'

test('renders brand name', () => {
  render(<Footer />)
  expect(screen.getAllByText(/Xay Xát Lúa Gạo/)[0]).toBeInTheDocument()
})

test('renders tagline', () => {
  render(<Footer />)
  expect(screen.getByText(footer.tagline)).toBeInTheDocument()
})
