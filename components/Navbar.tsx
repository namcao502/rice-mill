import { nav } from '@/lib/content'

export default function Navbar() {
  return (
    <header className="on-green fixed inset-x-0 top-0 z-50 h-14 px-4 sm:px-6 bg-(--color-brand-green) text-(--color-brand-light)">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3">
        <a href="#" className="whitespace-nowrap font-display text-base text-(--color-brand-gold) sm:text-xl">
          {nav.brand}
        </a>
        <nav className="-mr-2 flex h-full text-sm font-semibold sm:gap-4 sm:text-base">
          <a href={nav.serviceHref} className="flex items-center whitespace-nowrap px-2 underline-offset-4 hover:underline">
            {nav.serviceLabel}
          </a>
          <a href={nav.contactHref} className="flex items-center whitespace-nowrap px-2 underline-offset-4 hover:underline">
            {nav.contactLabel}
          </a>
        </nav>
      </div>
    </header>
  )
}
