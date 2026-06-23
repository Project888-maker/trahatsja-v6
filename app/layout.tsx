import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const _playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
})

const _cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'TRAHATSJA — Wear Your Confidence',
  description: 'Luxury lingerie and underwear. Crafted for those who command every room. Discover our curated collections for women and men.',
  keywords: 'luxury lingerie, underwear, TRAHATSJA, lace, satin, confidence, intimates',
  openGraph: {
    title: 'TRAHATSJA — Wear Your Confidence',
    description: 'Luxury lingerie and underwear. Crafted for those who command every room.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
