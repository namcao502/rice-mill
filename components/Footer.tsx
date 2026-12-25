import { footer } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="bg-(--color-brand-ink) px-4 py-8 text-center text-(--color-brand-light)">
      <p className="font-display text-lg text-(--color-brand-gold)">{footer.brand}</p>
      <p className="mt-1">{footer.tagline}</p>
    </footer>
  )
}
