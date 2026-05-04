import { render, screen } from '@testing-library/react'
import Contact from '../components/Contact'

test('renders contact heading', () => {
  render(<Contact />)
  expect(screen.getByRole('heading', { name: /liên hệ/i })).toBeInTheDocument()
})

test('renders phone number link', () => {
  render(<Contact />)
  const phoneLinks = screen.getAllByRole('link', { name: /0387 619 723/ })
  expect(phoneLinks.length).toBeGreaterThanOrEqual(1)
})

test('renders address label', () => {
  render(<Contact />)
  expect(screen.getByText(/địa chỉ/i)).toBeInTheDocument()
})

test('renders icon circle for each contact item', () => {
  render(<Contact />)
  const icons = screen.getAllByTestId('contact-icon')
  expect(icons).toHaveLength(3)
})
