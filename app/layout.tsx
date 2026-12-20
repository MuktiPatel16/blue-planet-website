
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { SiteFrame } from '@/components/site-frame'
import { company } from '@/lib/company'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: {
    default: `${company.shortName} | Agricultural Commodities`,
    template: `%s | ${company.shortName}`,
  },
  description:
    'Connecting India’s agricultural products with global markets through quality sourcing, dependable bulk supply, and trusted international trade partnerships.',
  metadataBase: new URL(company.domain),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: company.shortName,
    description: 'From India’s harvests to the world’s markets.',
    url: company.domain,
    siteName: company.shortName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/harvest-hero.png',
        alt: company.shortName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: company.shortName,
    description: 'From India’s harvests to the world’s markets.',
    images: ['/images/harvest-hero.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#123D32',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  alternateName: company.shortName,
  url: company.domain,
  email: company.email,
  telephone: company.phone,
  address: {
    '@type': 'PostalAddress',
    ...company.postalAddress,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: company.phone,
    email: company.email,
    areaServed: 'Worldwide',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <SiteFrame>{children}</SiteFrame>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
