import { render, screen } from '@testing-library/react'
import Hero from '../components/Hero'

test('renders h1 heading', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
})

test('renders primary call-to-action link', () => {
  render(<Hero />)
  expect(screen.getByRole('link', { name: /liên hệ/i })).toBeInTheDocument()
})

test('renders decorative wave divider', () => {
  const { container } = render(<Hero />)
  expect(container.querySelector('svg')).toBeInTheDocument()
})
