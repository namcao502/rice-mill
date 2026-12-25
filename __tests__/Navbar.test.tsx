import { render, screen } from '@testing-library/react'
import Navbar from '../components/Navbar'
import { nav } from '../lib/content'

test('renders brand name', () => {
  render(<Navbar />)
  expect(screen.getByText(nav.brand)).toBeInTheDocument()
})

test('renders contact link with correct href', () => {
  render(<Navbar />)
  const link = screen.getByRole('link', { name: /Liên hệ/ })
  expect(link).toHaveAttribute('href', '#lien-he')
})

test('renders service link without needing a menu', () => {
  render(<Navbar />)
  expect(screen.getByRole('link', { name: 'Dịch vụ' })).toHaveAttribute('href', '#dich-vu')
})
