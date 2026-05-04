import { render, screen, fireEvent } from '@testing-library/react'
import Navbar from '../components/Navbar'

test('renders brand name', () => {
  render(<Navbar />)
  expect(screen.getByText('Xay Xát Lúa Gạo')).toBeInTheDocument()
})

test('renders contact link with correct href', () => {
  render(<Navbar />)
  const link = screen.getByRole('link', { name: /Liên hệ/ })
  expect(link).toHaveAttribute('href', '#lien-he')
})

test('renders hamburger button', () => {
  render(<Navbar />)
  expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
})

test('shows service link when mobile menu is opened', () => {
  render(<Navbar />)
  fireEvent.click(screen.getByRole('button', { name: /menu/i }))
  expect(screen.getByText('Dịch vụ')).toBeInTheDocument()
})
