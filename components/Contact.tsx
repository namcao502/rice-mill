import { contact } from '@/lib/content'
import { ContactIcon } from '@/components/Icons'

export default function Contact() {
  return (
    <section
      id="lien-he"
      className="on-green scroll-mt-14 border-t-8 border-(--color-brand-wood) bg-(--color-brand-green) px-4 py-16 text-(--color-brand-light) sm:px-6 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">{contact.sectionTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed">{contact.sectionSubtitle}</p>
          <p className="mt-8 flex items-center gap-3 font-semibold">
            <ContactIcon name="phone" />
            {contact.phoneLabel}
          </p>
          <a
            href={`tel:${contact.phone}`}
            className="inline-block whitespace-nowrap font-display text-[clamp(2.5rem,11.5vw,5rem)] leading-tight text-(--color-brand-gold) underline-offset-8 hover:underline lg:text-[4.75rem]"
          >
            {contact.phoneDisplay}
          </a>
        </div>
        <dl className="space-y-8 self-end text-lg sm:text-xl">
          <div>
            <dt className="flex items-center gap-3 text-base font-semibold">
              <ContactIcon name="place" />
              {contact.addressLabel}
            </dt>
            <dd className="mt-2 text-pretty leading-relaxed">
              {contact.address}
              <a
                href={contact.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit py-2 font-semibold text-(--color-brand-gold) underline decoration-2 underline-offset-4"
              >
                {contact.mapLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-3 text-base font-semibold">
              <ContactIcon name="clock" />
              {contact.hoursLabel}
            </dt>
            <dd className="mt-2 text-pretty leading-relaxed">{contact.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
