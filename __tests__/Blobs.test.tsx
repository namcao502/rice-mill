import { render } from '@testing-library/react'
import { BlobA, BlobB, BlobC } from '../components/Blobs'

test('BlobA renders an svg with aria-hidden', () => {
  const { container } = render(<BlobA className="" />)
  const svg = container.querySelector('svg')
  expect(svg).toBeInTheDocument()
  expect(svg).toHaveAttribute('aria-hidden', 'true')
})

test('BlobB renders an svg', () => {
  const { container } = render(<BlobB className="" />)
  expect(container.querySelector('svg')).toBeInTheDocument()
})

test('BlobC renders an svg', () => {
  const { container } = render(<BlobC className="" />)
  expect(container.querySelector('svg')).toBeInTheDocument()
})
