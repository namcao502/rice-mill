import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('renders all three sections', () => {
  render(<Page />)
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /dịch vụ/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /liên hệ/i })).toBeInTheDocument()
})
