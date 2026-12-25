import { render, screen } from '@testing-library/react'
import Hero from '../components/Hero'
import { contact, hero } from '../lib/content'

test('renders h1 heading', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
})

test('primary call-to-action dials the mill', () => {
  render(<Hero />)
  expect(screen.getByRole('link', { name: /gọi/i })).toHaveAttribute('href', `tel:${contact.phone}`)
})

test('renders the mill scene with a text alternative', () => {
  render(<Hero />)
  expect(screen.getByRole('img', { name: hero.sceneAlt })).toBeInTheDocument()
})
