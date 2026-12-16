import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: { default: 'Blue Planet International | Agricultural Commodities', template: '%s | Blue Planet International' },
  description: 'Connecting India’s agricultural products with global markets through quality sourcing, dependable bulk supply, and trusted international trade partnerships.',
  metadataBase: new URL('https://www.blueplanetintl.com'),
  openGraph: { title: 'Blue Planet International', description: 'From India’s harvests to the world’s markets.', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#123D32' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
