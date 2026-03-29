import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartSidebar from '@/components/CartSidebar'

export const metadata: Metadata = {
  title: {
    default: 'Toner Originali HP e Brother — Consegna 24/48h | Nalan',
    template: '%s | Nalan Store',
  },
  description:
    'Toner e cartucce originali HP e Brother a prezzi competitivi. Garanzia del produttore, spedizione rapida in tutta Italia ed Europa. Soluzioni B2B per aziende.',
  keywords: ['toner originale', 'cartucce HP', 'toner Brother', 'consumabili stampante', 'toner ufficio'],
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Nalan Store',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartSidebar />
        </CartProvider>
      </body>
    </html>
  )
}
