import { hero } from '@/lib/content'
import { BlobA, BlobB, BlobC } from '@/components/Blobs'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-(--color-brand-green) to-green-800 text-white overflow-hidden pt-20">
      {/* Animated blob decorations */}
      <BlobA
        className="blob-float-1 absolute -top-20 -left-32 w-[500px] text-(--color-brand-gold) opacity-20 pointer-events-none"
      />
      <BlobC
        className="blob-float-3 absolute top-10 -right-20 w-[420px] text-green-300 opacity-[0.15] pointer-events-none"
      />
      <BlobB
        className="blob-float-2 absolute -bottom-16 left-10 w-[280px] text-(--color-brand-gold) opacity-[0.15] pointer-events-none"
      />

      <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('/rice-field.jpg')" }} />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="inline-block bg-(--color-brand-gold) text-green-900 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-6">
          {hero.badge}
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          {hero.title}<br />
          <span className="italic text-(--color-brand-gold)">{hero.titleAccent}</span>
        </h1>

        <p className="text-lg md:text-xl text-green-100 mb-10 max-w-xl mx-auto leading-relaxed">
          {hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={hero.ctaPrimaryHref}
            className="bg-(--color-brand-gold) text-green-900 font-bold px-8 py-4 rounded-full hover:bg-yellow-400 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href={hero.ctaSecondaryHref}
            className="border-2 border-white/60 text-white font-semibold px-8 py-4 rounded-full hover:border-white hover:bg-white/10 transition-all"
          >
            {hero.ctaSecondary}
          </a>
        </div>
      </div>

      {/* Wave divider */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
          preserveAspectRatio="none"
        >
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
