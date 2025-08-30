import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AvLinks - Hukuk Profesyonelleri İçin Platform',
    template: '%s | AvLinks',
  },
  description: 'Hukuk profesyonelleri için modern bilgi paylaşım platformu. Mevzuat, içtihat ve uzman yazılarına kolayca erişin.',
  keywords: ['hukuk', 'avukat', 'mevzuat', 'içtihat', 'hukuki', 'platform'],
  authors: [{ name: 'AvLinks Ekibi' }],
  creator: 'AvLinks',
  publisher: 'AvLinks',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://avlinks.com',
    siteName: 'AvLinks',
    title: 'AvLinks - Hukuk Profesyonelleri İçin Platform',
    description: 'Hukuk profesyonelleri için modern bilgi paylaşım platformu. Mevzuat, içtihat ve uzman yazılarına kolayca erişin.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AvLinks - Hukuk Platformu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AvLinks - Hukuk Profesyonelleri İçin Platform',
    description: 'Hukuk profesyonelleri için modern bilgi paylaşım platformu.',
    images: ['/og-image.png'],
    creator: '@avlinks',
  },
  metadataBase: new URL('https://avlinks.com'),
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Skip to content link for accessibility */}
          <a
            href="#main-content"
            className="skip-to-content"
          >
            Ana içeriğe geç
          </a>
          
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
