import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Paytone_One } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { site } from '@/lib/content'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-be-vietnam',
})

const paytone = Paytone_One({
  subsets: ['vietnamese', 'latin'],
  weight: '400',
  variable: '--font-paytone',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: '/',
    siteName: site.shortName,
    title: site.title,
    description: site.description,
    images: [{ url: '/chia-se.png', width: 1200, height: 630, alt: site.shareImageAlt }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#2b5a48',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${paytone.variable}`}>
      <body className="bg-(--color-brand-light) text-(--color-brand-ink) antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
