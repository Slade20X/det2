import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Oswald } from 'next/font/google'
import './globals.css'

const anton = Anton({
  variable: '--font-display',
  weight: '400',
  subsets: ['latin'],
})
const oswald = Oswald({
  variable: '--font-sans-custom',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'LOS SANTOS DETAILING — Studio Auto Detailingu',
  description:
    'Profesjonalny detailing samochodowy w stylu Los Santos. Korekta lakieru, powłoki ceramiczne, czyszczenie wnętrza. Twoja bryka jak z salonu.',
  generator: 'v0.app',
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

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pl"
      className={`${anton.variable} ${oswald.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
