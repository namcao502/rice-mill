import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

// Bắt buộc khi xuất trang tĩnh (output: 'export')
export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.shortName,
    description: site.description,
    lang: 'vi',
    start_url: '/',
    display: 'browser',
    background_color: '#efeadb',
    theme_color: '#2b5a48',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
