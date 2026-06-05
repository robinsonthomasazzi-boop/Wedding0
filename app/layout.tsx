import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Alan & Aneena - Wedding Invitation | 29 June 2026',
  description: 'Join us to celebrate the wedding of Alan and Aneena on 29 June 2026 at St. George Church, Kanhiradukam',
  openGraph: {
    title: 'Alan & Aneena - Wedding Invitation',
    description: 'Join us to celebrate our wedding on 29 June 2026',
    url: 'https://alan-aneena-wedding.vercel.app',
    type: 'website',
    images: [
      {
        url: '/wedding-logo.png',
        width: 1200,
        height: 1200,
        alt: 'Alan & Aneena Wedding Logo - 29 June 2026',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alan & Aneena - Wedding Invitation',
    description: 'Join us to celebrate our wedding on 29 June 2026',
    images: ['/wedding-logo.png'],
  },
  icons: {
    icon: '/wedding-logo.png',
    apple: '/wedding-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
