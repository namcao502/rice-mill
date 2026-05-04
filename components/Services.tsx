import { services, serviceSection } from '@/lib/content'

export default function Services() {
  return (
    <section id="dich-vu" className="py-24 px-6 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-(--color-brand-green) font-semibold uppercase tracking-widest text-sm mb-3">
            {serviceSection.badge}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight">
            {serviceSection.title}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">{serviceSection.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <article
              key={index}
              className="bg-(--color-brand-light) rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-green-200 group"
            >
              <div
                data-testid="service-icon"
                className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl mb-5 mx-auto group-hover:bg-(--color-brand-gold) group-hover:scale-110 transition-all duration-300"
              >
                {service.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
