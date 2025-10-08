import type React from 'react'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { ErrorBoundary, AsyncErrorBoundary } from '@/components/error-boundary'
import './globals.css'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Biforst - Smart Reefer Container Rental & Cold Chain Logistics',
  description:
    'Reliable refrigerated container rentals and end-to-end cold chain logistics across Malaysia. GDP-compliant solutions with 24/7 monitoring.',
  keywords:
    'reefer container, cold chain, logistics, Malaysia, container rental, refrigerated transport',
  authors: [{ name: 'Biforst Sdn Bhd' }],
  creator: 'Biforst Sdn Bhd',
  publisher: 'Biforst Sdn Bhd',
  robots: 'index, follow',
  metadataBase: new URL('https://biforst.my'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    url: 'https://biforst.my',
    title: 'Biforst - Smart Reefer Container Rental',
    description: 'Reliable refrigerated container rentals and cold chain logistics across Malaysia',
    siteName: 'Biforst',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Biforst - Smart Reefer Container Rental',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Biforst - Smart Reefer Container Rental',
    description: 'Reliable refrigerated container rentals and cold chain logistics across Malaysia',
    images: ['/og-image.png'],
  },
  verification: {
    // google: 'your-google-verification-code',
    // bing: 'your-bing-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body className="font-sans">
        <ErrorBoundary>
          <AsyncErrorBoundary>
            <Suspense fallback={null}>{children}</Suspense>
          </AsyncErrorBoundary>
        </ErrorBoundary>
        <Analytics />
      </body>
    </html>
  )
}
