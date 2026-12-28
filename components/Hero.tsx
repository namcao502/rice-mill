import { hero } from '@/lib/content'
import MillScene from '@/components/MillScene'
import TinRoof from '@/components/TinRoof'

function Nail({ className }: { className: string }) {
  return <span aria-hidden="true" className={`absolute size-2.5 rounded-full bg-(--color-brand-ink) ${className}`} />
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-14">
      <TinRoof />
      {/* Cảnh trại xay: bảng hiệu bên trái, máy xay bên phải */}
      <div className="px-4 sm:px-6">
      <div className="relative mx-auto grid max-w-6xl items-end gap-8 pt-6 lg:grid-cols-[5fr_6fr] lg:gap-10 lg:pt-8">
        <div className="lg:self-center lg:pb-28">
          <div className="relative border-[10px] border-(--color-brand-wood) bg-(--color-brand-green) outline-3 -outline-offset-3 outline-(--color-brand-ink) px-5 py-7 text-center text-(--color-brand-light) sm:px-8">
            <Nail className="left-2 top-2" />
            <Nail className="right-2 top-2" />
            <Nail className="bottom-2 left-2" />
            <Nail className="bottom-2 right-2" />
            <h1 className="font-display">
              <span className="block text-2xl sm:text-4xl">{hero.title}</span>{' '}
              <span className="mt-1 block whitespace-nowrap text-[clamp(3rem,15vw,5.5rem)] leading-[1.2] text-(--color-brand-gold) lg:text-[5.25rem]">
                {hero.titleAccent}
              </span>
            </h1>
            <p className="mt-3 border-t-2 border-(--color-brand-gold) pt-3 font-semibold sm:text-lg">{hero.signLine}</p>
          </div>

          <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-relaxed">{hero.subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={hero.ctaPrimaryHref}
              className="whitespace-nowrap bg-(--color-brand-red) px-6 py-3.5 text-lg font-bold text-white hover:bg-(--color-brand-ink)"
            >
              {hero.ctaPrimary}
            </a>
            <a
              href={hero.ctaSecondaryHref}
              className="whitespace-nowrap py-3 text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-(--color-brand-red)"
            >
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-1/6 w-screen -translate-x-1/2 border-t-[3px] border-(--color-brand-ink) bg-(--color-brand-floor) lg:w-[200vw]"
          />
          <MillScene alt={hero.sceneAlt} className="relative block h-auto w-full" />
        </div>
      </div>
      </div>
    </section>
  )
}
