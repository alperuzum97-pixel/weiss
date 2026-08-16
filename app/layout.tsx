import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Fraunces } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.weiss-immobilien-service.de'),
  title: {
    default: 'Weiss Immobilien Service – Rundum-Service für Ihre Außenanlagen',
    template: '%s | Weiss Immobilien Service',
  },
  description:
    'Weiss Immobilien Service bietet bundesweit professionelle Grünpflege, Gartenbau, Graupflege, Spielplatzprüfung, Dachrinnen- und Vordachreinigung – zuverlässig und mit höchstem Qualitätsanspruch.',
  keywords: [
    'Grünpflege',
    'Gartenbau',
    'Graupflege',
    'Spielplatzprüfer',
    'Dachrinnenreinigung',
    'Vordachreinigung',
    'Immobilienservice',
    'Außenanlagen',
    'Düsseldorf',
    'Graz',
  ],
  generator: 'v0.app',
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2f5e3f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${manrope.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
