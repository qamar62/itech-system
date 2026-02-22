import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const viewport: Viewport = {
  themeColor: '#0A0F1C',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'ITECH SYSTEM FZE LLC | CCTV Installation & Security Camera Services in Ajman, UAE',
  description:
    'Professional CCTV installation, IP camera setup, wireless cameras, and security solutions in Ajman, Dubai, Sharjah & UAE. Certified technicians, 24/7 support. Get a free quote today!',
  keywords: [
    'CCTV installation Ajman',
    'Security camera installation UAE',
    'Home & office surveillance Ajman',
    'IP camera installation near me',
    'CCTV installation Dubai',
    'Security camera Sharjah',
  ],
  openGraph: {
    title: 'ITECH SYSTEM FZE LLC | CCTV & Security Camera Installation',
    description:
      'Protect your home & business with professional CCTV installation services in Ajman, Dubai & Sharjah. Free quotes available.',
    type: 'website',
    locale: 'en_AE',
    siteName: 'ITECH SYSTEM FZE LLC',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'ITECH SYSTEM FZE LLC',
              description:
                'Professional CCTV installation and security camera services in Ajman, UAE.',
              telephone: '+971508016045',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'CWS-IV-224490, 26th Floor, Amber Gem Tower',
                addressLocality: 'Ajman',
                addressCountry: 'AE',
              },
              areaServed: ['Ajman', 'Sharjah', 'Dubai', 'Umm Al Quwain'],
              serviceType: [
                'CCTV Installation',
                'IP Camera Installation',
                'Wireless Camera Setup',
                'Security Maintenance',
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
