import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: 'Hamza Niaz | Frontend Developer',
  description: 'Frontend Developer building and maintaining production web applications with React, Next.js, and TypeScript.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', 'Web Development', 'Portfolio'],
  authors: [{ name: 'Hamza Niaz' }],
  creator: 'Hamza Niaz',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hamzaniaz.dev',
    siteName: 'Hamza Niaz Portfolio',
    title: 'Hamza Niaz | Frontend Developer',
    description: 'Frontend Developer building and maintaining production web applications with React, Next.js, and TypeScript.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamza Niaz | Frontend Developer',
    description: 'Frontend Developer building and maintaining production web applications with React, Next.js, and TypeScript.',
    creator: '@hamzaniaz',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
