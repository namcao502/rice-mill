import { render, screen } from '@testing-library/react'
import Contact from '../components/Contact'
import { contact } from '../lib/content'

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

test('renders opening hours', () => {
  render(<Contact />)
  expect(screen.getByText(contact.hours)).toBeInTheDocument()
})

test('map link opens safely in a new tab', () => {
  render(<Contact />)
  const link = screen.getByRole('link', { name: contact.mapLabel })
  expect(link).toHaveAttribute('href', contact.mapHref)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

test('renders an icon for phone, address and hours', () => {
  render(<Contact />)
  expect(screen.getAllByTestId('contact-icon')).toHaveLength(3)
})
