import { footer } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6 text-center">
      <p className="font-display font-bold text-lg text-(--color-brand-gold)">{footer.brand}</p>
      <p className="text-gray-400 text-sm mt-1">{footer.tagline}</p>
    </footer>
  )
}
