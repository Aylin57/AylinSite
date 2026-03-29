import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  title: 'Aylin Atamer | Kişiye Özel Online Koçluk',
  description: 'Hedeflerine göre şekillenen antrenman ve beslenme koçluğu. En iyi versiyonuna ulaş.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={outfit.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
