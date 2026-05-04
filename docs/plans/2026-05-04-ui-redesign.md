# UI Redesign Implementation Plan

> **For agentic workers:** Use s3-implement to execute this plan task-by-task.

**Goal:** Adopt the premium design language from the reference (Playfair Display headings, animated blob backgrounds, scroll-aware navbar, hamburger mobile menu, refined hover interactions) while keeping the existing green/gold brand palette and all Vietnamese content.

**Architecture:** Five tasks in dependency order. Tasks 1-2 are pure infrastructure (CSS + static SVG). Task 3 introduces the only new client component (Navbar). Tasks 4-5 are server-component updates that consume the new CSS classes and Blob components. All existing test contracts pass unchanged; new Navbar tests cover the hamburger behavior.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript 5, Tailwind CSS v4, Vitest + React Testing Library, Google Fonts (Playfair Display + DM Sans)

---

### Task 1: Typography, blob animations, content additions

**Files:**
- Modify: `app/globals.css`
- Modify: `lib/content.ts`
- Modify: `__tests__/content.test.ts`

No behavioral test is possible for pure CSS changes. The content.ts test is updated to cover the new nav fields.

- [ ] **Step 1: Write failing test for new nav fields**

In `__tests__/content.test.ts`, add `nav` to the existing import at line 1:

```ts
import { hero, services, serviceSection, contact, nav } from '../lib/content'
```

Then append this test at the end of the file:

```ts
test('nav has service label and href', () => {
  expect(nav.serviceLabel).toBeTruthy()
  expect(nav.serviceHref).toBe('#dich-vu')
})
```

- [ ] **Step 2: Run -- expect FAIL**

Run: `npx vitest run __tests__/content.test.ts`
Expected: FAIL "nav.serviceLabel is not a property" (field doesn't exist yet)

- [ ] **Step 3: Add service nav fields to lib/content.ts**

Replace the `nav` export in `lib/content.ts`:

```ts
export const nav = {
  brand: 'Xay Xát Lúa Gạo',
  contactLabel: 'Liên hệ',
  contactHref: '#lien-he',
  serviceLabel: 'Dịch vụ',
  serviceHref: '#dich-vu',
}
```

- [ ] **Step 4: Replace app/globals.css**

Full replacement of `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-green: #2d6a4f;
  --color-brand-gold: #d4a017;
  --color-brand-light: #f8f5e6;
  --font-family-sans: 'DM Sans', sans-serif;
}

:root {
  --color-brand-green: #2d6a4f;
  --color-brand-gold: #d4a017;
  --color-brand-light: #f8f5e6;
  --font-display: 'Playfair Display', serif;
}

@keyframes blobFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(16px, -20px) scale(1.03); }
  66%       { transform: translate(-10px, 12px) scale(0.97); }
}
@keyframes blobFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  40%       { transform: translate(-18px, 14px) scale(1.04); }
  75%       { transform: translate(12px, -8px) scale(0.96); }
}
@keyframes blobFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(8px, 18px) scale(1.02); }
}

.blob-float-1 { animation: blobFloat1 12s ease-in-out infinite; }
.blob-float-2 { animation: blobFloat2 15s ease-in-out infinite; }
.blob-float-3 { animation: blobFloat3 10s ease-in-out infinite; }

.font-display { font-family: var(--font-display); }

html { scroll-behavior: smooth; }
```

- [ ] **Step 5: Run -- expect PASS**

Run: `npx vitest run __tests__/content.test.ts`
Expected: PASS (4 tests)

---

### Task 2: Blob SVG components

**Files:**
- Create: `components/Blobs.tsx`
- Create: `__tests__/Blobs.test.tsx`

- [ ] **Step 1: Write failing test**

```tsx
// __tests__/Blobs.test.tsx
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
```

- [ ] **Step 2: Run -- expect FAIL**

Run: `npx vitest run __tests__/Blobs.test.tsx`
Expected: FAIL "Cannot find module '../components/Blobs'"

- [ ] **Step 3: Create components/Blobs.tsx**

```tsx
import type { CSSProperties } from 'react'

interface BlobProps {
  className?: string
  style?: CSSProperties
}

export function BlobA({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M300,80 C370,100 410,180 380,270 C350,360 240,400 160,370 C80,340 20,260 40,170 C60,80 130,20 210,30 C260,37 280,65 300,80Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BlobB({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M220,40 C270,70 290,140 260,200 C230,260 150,290 90,260 C30,230 10,150 40,90 C70,30 140,0 190,20 C205,25 215,34 220,40Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BlobC({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 350 350"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M180,20 C250,10 330,60 340,140 C350,220 300,310 220,330 C140,350 50,300 20,220 C-10,140 30,40 100,20 C130,12 158,23 180,20Z"
        fill="currentColor"
      />
    </svg>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**

Run: `npx vitest run __tests__/Blobs.test.tsx`
Expected: PASS (3 tests)

---

### Task 3: Navbar -- client component, scroll effect, hamburger menu

**Files:**
- Modify: `components/Navbar.tsx`
- Modify: `__tests__/Navbar.test.tsx`

- [ ] **Step 1: Write failing tests for hamburger and mobile menu**

Full replacement of `__tests__/Navbar.test.tsx`:

```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import Navbar from '../components/Navbar'

test('renders brand name', () => {
  render(<Navbar />)
  expect(screen.getByText('Xay Xát Lúa Gạo')).toBeInTheDocument()
})

test('renders contact link with correct href', () => {
  render(<Navbar />)
  const link = screen.getByRole('link', { name: /Liên hệ/ })
  expect(link).toHaveAttribute('href', '#lien-he')
})

test('renders hamburger button', () => {
  render(<Navbar />)
  expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
})

test('shows service link when mobile menu is opened', () => {
  render(<Navbar />)
  fireEvent.click(screen.getByRole('button', { name: /menu/i }))
  expect(screen.getByText('Dịch vụ')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run -- expect FAIL**

Run: `npx vitest run __tests__/Navbar.test.tsx`
Expected: FAIL on the last two tests ("button not found", "Dịch vụ not found")

- [ ] **Step 3: Rewrite components/Navbar.tsx**

Full replacement of `components/Navbar.tsx`:

```tsx
'use client'
import { useState, useEffect } from 'react'
import { nav } from '@/lib/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const frosted = scrolled || menuOpen

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 py-4 flex items-center justify-between transition-all duration-300 ${
          frosted ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <span
          className={`font-bold text-base sm:text-xl transition-colors duration-300 ${
            frosted ? 'text-(--color-brand-green)' : 'text-white'
          }`}
        >
          {nav.brand}
        </span>

        {/* Desktop CTA */}
        <a
          href={nav.contactHref}
          className="hidden sm:inline-block bg-(--color-brand-gold) text-green-900 font-semibold px-5 py-2 rounded-full text-sm hover:bg-yellow-400 transition-colors"
        >
          {nav.contactLabel}
        </a>

        {/* Hamburger -- visible on mobile only */}
        <button
          className="sm:hidden p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={frosted ? '#2d6a4f' : 'white'} strokeWidth="2">
              <line x1="4" y1="4" x2="20" y2="20"/>
              <line x1="20" y1="4" x2="4" y2="20"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={frosted ? '#2d6a4f' : 'white'} strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="16" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </header>

      {/* Mobile full-screen drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-(--color-brand-light) flex flex-col items-center justify-center gap-10">
          <a
            href={nav.serviceHref}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl font-bold text-(--color-brand-green)"
          >
            {nav.serviceLabel}
          </a>
          <a
            href={nav.contactHref}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl font-bold text-(--color-brand-green)"
          >
            {nav.contactLabel}
          </a>
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**

Run: `npx vitest run __tests__/Navbar.test.tsx`
Expected: PASS (4 tests)

---

### Task 4: Hero -- blob decorations + Playfair heading

**Files:**
- Modify: `components/Hero.tsx`

No new tests needed. The three existing Hero tests continue to pass:
- `getByRole('heading', { level: 1 })` -- h1 still present
- `getByRole('link', { name: /liên hệ/i })` -- CTA still present
- `container.querySelector('svg')` -- BlobA is the first SVG in the component, satisfies the check

- [ ] **Step 1: Confirm existing tests pass before changes**

Run: `npx vitest run __tests__/Hero.test.tsx`
Expected: PASS (3 tests) -- baseline confirmation

- [ ] **Step 2: Rewrite components/Hero.tsx**

Full replacement of `components/Hero.tsx`:

```tsx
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
```

- [ ] **Step 3: Run -- expect PASS**

Run: `npx vitest run __tests__/Hero.test.tsx`
Expected: PASS (3 tests)

---

### Task 5: Services, Contact, Footer -- Playfair headings + polish

**Files:**
- Modify: `components/Services.tsx`
- Modify: `components/Contact.tsx`
- Modify: `components/Footer.tsx`

All existing tests for these components continue to pass unchanged -- only classes and element structure change, not content or roles.

- [ ] **Step 1: Confirm baseline**

Run: `npx vitest run __tests__/Services.test.tsx __tests__/Contact.test.tsx __tests__/Footer.test.tsx`
Expected: PASS (3 + 4 + 2 = 9 tests)

- [ ] **Step 2: Rewrite components/Services.tsx**

Full replacement:

```tsx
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
```

- [ ] **Step 3: Rewrite components/Contact.tsx**

Full replacement:

```tsx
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
```

- [ ] **Step 4: Rewrite components/Footer.tsx**

Full replacement:

```tsx
import { footer } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6 text-center">
      <p className="font-display font-bold text-lg text-(--color-brand-gold)">{footer.brand}</p>
      <p className="text-gray-400 text-sm mt-1">{footer.tagline}</p>
    </footer>
  )
}
```

- [ ] **Step 5: Run -- expect PASS**

Run: `npx vitest run __tests__/Services.test.tsx __tests__/Contact.test.tsx __tests__/Footer.test.tsx`
Expected: PASS (9 tests)

---

## Final Verification

```
npx vitest run
npx tsc --noEmit
```

Expected: 24 tests pass (18 existing + 1 content + 3 Blobs + 2 new Navbar), zero TypeScript errors.
