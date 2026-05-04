import { render, screen } from '@testing-library/react'
import Services from '../components/Services'
import { services } from '../lib/content'

test('renders section heading', () => {
  render(<Services />)
  expect(screen.getByRole('heading', { name: /dịch vụ/i })).toBeInTheDocument()
})

test('renders at least 3 service cards', () => {
  render(<Services />)
  const cards = screen.getAllByRole('article')
  expect(cards.length).toBeGreaterThanOrEqual(3)
})

test('renders icon circle for each service', () => {
  render(<Services />)
  const icons = screen.getAllByTestId('service-icon')
  expect(icons).toHaveLength(services.length)
})
