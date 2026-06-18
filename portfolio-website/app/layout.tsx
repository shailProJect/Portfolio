import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Shailesh Choudhary | Senior Software Developer | Full Stack Engineer',
  description: 'Senior Software Developer specializing in Java, Spring Boot, Microservices, Next.js, and AWS. Building scalable enterprise solutions with 4+ years of experience.',
  keywords: ['Senior Software Developer', 'Java Developer', 'Spring Boot', 'Microservices', 'Full Stack Developer', 'Next.js', 'AWS', 'Backend Engineering', 'Frontend Development', 'Shailesh Choudhary'],
  authors: [{ name: 'Shailesh Choudhary', url: 'https://shailesh.dev' }],
  creator: 'Shailesh Choudhary',
  publisher: 'Shailesh Choudhary',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shailesh.dev',
    title: 'Shailesh Choudhary | Senior Software Developer',
    description: 'Premium portfolio of a Senior Full Stack Developer. Specialized in Java, Spring Boot, Microservices, and cloud-native technologies.',
    images: [
      {
        url: 'https://shailesh.dev/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Shailesh Choudhary - Senior Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shailesh Choudhary | Senior Software Developer',
    description: 'Building scalable enterprise solutions with Java, Spring Boot, and Modern Web Technologies',
    images: ['https://shailesh.dev/og-image.png'],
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

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#00f5ff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`} style={{ background: '#050816' }}>
      <body className="font-sans antialiased bg-[#050816] text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
