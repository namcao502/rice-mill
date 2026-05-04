import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Xay Xát Lúa Gạo - Dịch Vụ Xay Xát Chuyên Nghiệp',
  description: 'Dịch vụ xay xát lúa gạo chất lượng cao, uy tín tại địa phương.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-(--color-brand-light) antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
