import { services, serviceSection } from '@/lib/content'
import { ServiceIcon } from '@/components/Icons'

export default function Services() {
  return (
    <section id="dich-vu" className="scroll-mt-14 px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl leading-tight text-(--color-brand-green) sm:text-4xl">
            {serviceSection.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">{serviceSection.subtitle}</p>
        </div>
        <div className="divide-y-2 divide-(--color-brand-floor) border-y-2 border-(--color-brand-floor)">
          {services.map((service) => (
            <article key={service.title} className="flex items-center gap-5 py-5 sm:gap-7">
              <div data-testid="service-icon" className="size-16 shrink-0 sm:size-20">
                <ServiceIcon name={service.icon} />
              </div>
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">{service.title}</h3>
                <p className="mt-1 text-pretty leading-relaxed sm:text-lg">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
