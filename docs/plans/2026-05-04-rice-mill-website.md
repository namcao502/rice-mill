# Rice Mill Service Website Implementation Plan

> **For agentic workers:** Use s3-implement to execute this plan task-by-task.

**Goal:** Build a single-page Next.js website in Vietnamese presenting a rice mill service with Hero, Services, and Contact sections.

**Architecture:** Static Next.js 15 App Router site with no backend or database. All Vietnamese text lives in a single constants file (`lib/content.ts`). Tailwind CSS v4 handles styling via CSS-based theme. Three section components compose into one page.

**Tech Stack:** Next.js 15, React 19, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/postcss`), Vitest + React Testing Library

---

## Assumptions

- Business name: "Xay Xát Lúa Gạo" (placeholder -- user updates `lib/content.ts` directly)
- Phone and address: placeholder values in `lib/content.ts`
- No i18n library needed -- Vietnamese is the only language
- Deployment target: Vercel (static export compatible)

---

### Task 1: Scaffold Next.js 15 project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `next.config.ts`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`

- [ ] **Step 1: Create project files**

`package.json`:
```json
{
  "name": "rice-mill",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "latest",
    "@testing-library/jest-dom": "latest",
    "@testing-library/react": "latest",
    "@types/node": "^22",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "@vitejs/plugin-react": "latest",
    "jsdom": "latest",
    "postcss": "latest",
    "tailwindcss": "latest",
    "typescript": "^5",
    "vitest": "latest"
  }
}
```

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

`postcss.config.mjs`:
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
```

`next.config.ts`:
```ts
import type { NextConfig } from 'next'

const config: NextConfig = {}

export default config
```

`app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-green: #2d6a4f;
  --color-brand-gold: #d4a017;
  --color-brand-light: #f8f5e6;
  --font-family-sans: 'Be Vietnam Pro', sans-serif;
}

html {
  scroll-behavior: smooth;
}
```

`app/layout.tsx`:
```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Xay Xát Lúa Gạo - Dịch Vụ Xay Xát Chuyên Nghiệp',
  description: 'Dịch vụ xay xát lúa gạo chất lượng cao, uy tín tại địa phương.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-(--color-brand-light) antialiased">{children}</body>
    </html>
  )
}
```

`vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
    css: false,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, '.'),
    },
  },
})
```

`vitest.setup.ts`:
```ts
import '@testing-library/jest-dom/vitest'
```

- [ ] **Step 2: Install dependencies**
Run: `npm install`
Expected: node_modules created, no errors

- [ ] **Step 3: Verify TypeScript compiles**
Run: `npx tsc --noEmit`
Expected: No errors

---

### Task 2: Vietnamese content constants

**Files:**
- Create: `lib/content.ts`
- Test: `__tests__/content.test.ts`

- [ ] **Step 1: Write the failing test**
```ts
// __tests__/content.test.ts
import { hero, services, serviceSection, contact } from '../lib/content'

test('hero has title and subtitle', () => {
  expect(hero.title).toBeTruthy()
  expect(hero.subtitle).toBeTruthy()
  expect(hero.ctaPrimary).toBeTruthy()
  expect(hero.ctaSecondary).toBeTruthy()
})

test('services has at least 3 items with icon, title, description', () => {
  expect(services.length).toBeGreaterThanOrEqual(3)
  services.forEach((s) => {
    expect(s.icon).toBeTruthy()
    expect(s.title).toBeTruthy()
    expect(s.description).toBeTruthy()
  })
})

test('contact has phone and address', () => {
  expect(contact.phone).toMatch(/^0\d{9}$/)
  expect(contact.address).toBeTruthy()
  expect(contact.hours).toBeTruthy()
})
```

- [ ] **Step 2: Run -- expect FAIL**
Run: `npx vitest run __tests__/content.test.ts`
Expected: FAIL -- module not found

- [ ] **Step 3: Write minimal implementation**
```ts
// lib/content.ts

export const hero = {
  badge: 'Dịch vụ xay xát chuyên nghiệp',
  title: 'Xay Xát Lúa Gạo',
  titleAccent: 'Chất Lượng Cao',
  subtitle:
    'Chúng tôi cung cấp dịch vụ xay xát lúa, đánh bóng gạo và đóng gói ' +
    'với công nghệ hiện đại, đảm bảo chất lượng và giá cả cạnh tranh.',
  ctaPrimary: 'Liên hệ ngay',
  ctaPrimaryHref: '#lien-he',
  ctaSecondary: 'Xem dịch vụ',
  ctaSecondaryHref: '#dich-vu',
}

export const serviceSection = {
  badge: 'Những gì chúng tôi cung cấp',
  title: 'Dịch Vụ Của Chúng Tôi',
  subtitle:
    'Mang đến giải pháp xay xát toàn diện, uy tín và hiệu quả cho nông dân và doanh nghiệp.',
}

export const services = [
  {
    icon: '🌾',
    title: 'Xay Xát Lúa',
    description:
      'Xay xát lúa tươi với máy móc hiện đại, cho ra gạo sạch đạt chuẩn chất lượng. Phù hợp với cả hộ gia đình và thương mại.',
  },
  {
    icon: '✨',
    title: 'Đánh Bóng Gạo',
    description:
      'Gạo sau khi xay được đánh bóng kỹ, loại bỏ cám và tạp chất, cho hạt gạo trắng đẹp, thơm ngon khi nấu.',
  },
  {
    icon: '📦',
    title: 'Đóng Gói & Bảo Quản',
    description:
      'Đóng gói gạo theo yêu cầu: bao 5kg, 10kg, 25kg, 50kg. Đảm bảo gạo được bảo quản tươi lâu, tránh ẩm mốc.',
  },
  {
    icon: '🚚',
    title: 'Giao Hàng Tại Nhà',
    description:
      'Hỗ trợ giao hàng tận nơi trong khu vực. Nhanh chóng, đúng giờ, an toàn. Đặt đơn số lượng lớn giảm giá đặc biệt.',
  },
]

export const contact = {
  sectionBadge: 'Đặt hàng và tư vấn',
  sectionTitle: 'Liên Hệ Với Chúng Tôi',
  sectionSubtitle:
    'Liên hệ ngay hôm nay để được tư vấn miễn phí và nhận báo giá tốt nhất.',
  phone: '0901234567',
  phoneDisplay: '0901 234 567',
  phoneLabel: 'Số điện thoại',
  address: '123 Đường Lúa Vàng, Xã Đồng Tháp, Tỉnh An Giang',
  addressLabel: 'Địa chỉ',
  hours: 'Thứ 2 - Thứ 7: 6:00 - 18:00\nChủ Nhật: 7:00 - 12:00',
  hoursLabel: 'Giờ làm việc',
  ctaLabel: 'Gọi ngay: 0901 234 567',
}
```

- [ ] **Step 4: Run -- expect PASS**
Run: `npx vitest run __tests__/content.test.ts`
Expected: PASS

---

### Task 3: Hero section component

**Files:**
- Create: `components/Hero.tsx`
- Test: `__tests__/Hero.test.tsx`

- [ ] **Step 1: Write the failing test**
```tsx
// __tests__/Hero.test.tsx
import { render, screen } from '@testing-library/react'
import Hero from '../components/Hero'

test('renders h1 heading', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
})

test('renders primary call-to-action link', () => {
  render(<Hero />)
  expect(screen.getByRole('link', { name: /liên hệ/i })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run -- expect FAIL**
Run: `npx vitest run __tests__/Hero.test.tsx`
Expected: FAIL -- module not found

- [ ] **Step 3: Write minimal implementation**
```tsx
// components/Hero.tsx
import { hero } from '@/lib/content'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-linear-to-br from-(--color-brand-green) to-green-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('/rice-field.jpg')" }} />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-(--color-brand-gold) font-semibold uppercase tracking-widest text-sm mb-4">
          {hero.badge}
        </p>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          {hero.title}<br />
          <span className="text-(--color-brand-gold)">{hero.titleAccent}</span>
        </h1>
        <p className="text-lg md:text-xl text-green-100 mb-10 max-w-xl mx-auto">
          {hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={hero.ctaPrimaryHref}
            className="bg-(--color-brand-gold) text-green-900 font-bold px-8 py-4 rounded-full hover:bg-yellow-400 transition-colors"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href={hero.ctaSecondaryHref}
            className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-green-900 transition-colors"
          >
            {hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**
Run: `npx vitest run __tests__/Hero.test.tsx`
Expected: PASS

---

### Task 4: Services section component

**Files:**
- Create: `components/Services.tsx`
- Test: `__tests__/Services.test.tsx`

- [ ] **Step 1: Write the failing test**
```tsx
// __tests__/Services.test.tsx
import { render, screen } from '@testing-library/react'
import Services from '../components/Services'

test('renders section heading', () => {
  render(<Services />)
  expect(screen.getByRole('heading', { name: /dịch vụ/i })).toBeInTheDocument()
})

test('renders at least 3 service cards', () => {
  render(<Services />)
  const cards = screen.getAllByRole('article')
  expect(cards.length).toBeGreaterThanOrEqual(3)
})
```

- [ ] **Step 2: Run -- expect FAIL**
Run: `npx vitest run __tests__/Services.test.tsx`
Expected: FAIL -- module not found

- [ ] **Step 3: Write minimal implementation**
```tsx
// components/Services.tsx
import { services, serviceSection } from '@/lib/content'

export default function Services() {
  return (
    <section id="dich-vu" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-(--color-brand-green) font-semibold uppercase tracking-widest text-sm mb-3">
            {serviceSection.badge}
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{serviceSection.title}</h2>
          <p className="text-gray-500 max-w-xl mx-auto">{serviceSection.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-(--color-brand-light) rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-5">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**
Run: `npx vitest run __tests__/Services.test.tsx`
Expected: PASS

---

### Task 5: Contact section component

**Files:**
- Create: `components/Contact.tsx`
- Test: `__tests__/Contact.test.tsx`

- [ ] **Step 1: Write the failing test**
```tsx
// __tests__/Contact.test.tsx
import { render, screen } from '@testing-library/react'
import Contact from '../components/Contact'

test('renders contact heading', () => {
  render(<Contact />)
  expect(screen.getByRole('heading', { name: /liên hệ/i })).toBeInTheDocument()
})

test('renders phone number link', () => {
  render(<Contact />)
  const phoneLinks = screen.getAllByRole('link', { name: /0901 234 567/ })
  expect(phoneLinks.length).toBeGreaterThanOrEqual(1)
})

test('renders address label', () => {
  render(<Contact />)
  expect(screen.getByText(/địa chỉ/i)).toBeInTheDocument()
})
```

- [ ] **Step 2: Run -- expect FAIL**
Run: `npx vitest run __tests__/Contact.test.tsx`
Expected: FAIL -- module not found

- [ ] **Step 3: Write minimal implementation**
```tsx
// components/Contact.tsx
import { contact } from '@/lib/content'

const contactItems = [
  { icon: '📞', label: contact.phoneLabel, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
  { icon: '📍', label: contact.addressLabel, value: contact.address, href: null },
  { icon: '🕘', label: contact.hoursLabel, value: contact.hours, href: null },
]

export default function Contact() {
  return (
    <section id="lien-he" className="py-24 px-6 bg-(--color-brand-green) text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-(--color-brand-gold) font-semibold uppercase tracking-widest text-sm mb-3">
            {contact.sectionBadge}
          </p>
          <h2 className="text-4xl font-bold mb-4">{contact.sectionTitle}</h2>
          <p className="text-green-200 max-w-lg mx-auto">{contact.sectionSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {contactItems.map((item) => (
            <div key={item.label} className="bg-green-700 rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <p className="text-green-300 text-sm uppercase tracking-wide mb-2">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-xl font-bold hover:text-(--color-brand-gold) transition-colors whitespace-pre-line"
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
            className="inline-block bg-(--color-brand-gold) text-green-900 font-bold text-lg px-12 py-5 rounded-full hover:bg-yellow-400 transition-colors"
          >
            {contact.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**
Run: `npx vitest run __tests__/Contact.test.tsx`
Expected: PASS

---

### Task 6: Compose main page and verify

**Files:**
- Create: `app/page.tsx`
- Test: `__tests__/page.test.tsx`

- [ ] **Step 1: Write the failing test**
```tsx
// __tests__/page.test.tsx
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('renders all three sections', () => {
  render(<Page />)
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /dịch vụ/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /liên hệ/i })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run -- expect FAIL**
Run: `npx vitest run __tests__/page.test.tsx`
Expected: FAIL -- module not found

- [ ] **Step 3: Write minimal implementation**
```tsx
// app/page.tsx
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Contact from '@/components/Contact'

export default function Page() {
  return (
    <main>
      <Hero />
      <Services />
      <Contact />
    </main>
  )
}
```

- [ ] **Step 4: Run -- expect PASS**
Run: `npx vitest run __tests__/page.test.tsx`
Expected: PASS

- [ ] **Step 5: Run full test suite**
Run: `npx vitest run`
Expected: All tests PASS

- [ ] **Step 6: Start dev server and verify in browser**
Run: `npm run dev`
Open: http://localhost:3000
Verify: Hero, Services, Contact sections render correctly in Vietnamese

---

## Out of Scope

- Database, CMS, or dynamic content
- Image assets (placeholders via gradients)
- Contact form with backend submission
- Multi-language support
- SEO sitemap / robots.txt
