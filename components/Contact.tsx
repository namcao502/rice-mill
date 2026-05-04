import { contact } from '@/lib/content'
import { BlobC } from '@/components/Blobs'

const contactItems = [
  { icon: '📞', label: contact.phoneLabel, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
  { icon: '📍', label: contact.addressLabel, value: contact.address, href: contact.mapHref },
  { icon: '🕘', label: contact.hoursLabel, value: contact.hours, href: null },
]

export default function Contact() {
  return (
    <section id="lien-he" className="relative py-24 px-6 bg-(--color-brand-green) text-white scroll-mt-20 overflow-hidden">
      <BlobC
        className="blob-float-1 absolute -left-32 -bottom-16 w-[480px] text-green-300 opacity-10 pointer-events-none"
      />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-(--color-brand-gold) font-semibold uppercase tracking-widest text-sm mb-3">
            {contact.sectionBadge}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {contact.sectionTitle}
          </h2>
          <p className="text-green-200 max-w-lg mx-auto">{contact.sectionSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/15 transition-colors"
            >
              <div
                data-testid="contact-icon"
                className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl mb-4 mx-auto"
              >
                {item.icon}
              </div>
              <p className="text-green-300 text-sm uppercase tracking-wide mb-2">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  {...(item.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="text-lg font-semibold hover:text-(--color-brand-gold) transition-colors whitespace-pre-line hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-lg font-semibold whitespace-pre-line">{item.value}</p>
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <a
            href={`tel:${contact.phone}`}
            className="inline-block bg-(--color-brand-gold) text-green-900 font-bold text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-5 rounded-full hover:bg-yellow-400 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            {contact.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
