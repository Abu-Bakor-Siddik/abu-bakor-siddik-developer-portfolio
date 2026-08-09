import { Analytics } from '@vercel/analytics/next'
import { Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'
 
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  title: 'Abu Bakor Siddik — AI-Powered Web Developer',
  description:
    'Abu Bakor Siddik is a Computer Science & Engineering student and AI-powered web developer building modern web applications with Next.js, React, and the MERN stack.',
  keywords: [
    'Abu Bakor Siddik',
    'AI-Powered Web Developer',
    'Web Developer',
    'Next.js',
    'React',
    'MERN Stack',
    'Machine Learning',
    'Computer Science',
    'Portfolio',
  ],
  authors: [{ name: 'Abu Bakor Siddik' }],
  creator: 'Abu Bakor Siddik',
  openGraph: {
    type: 'website',
    title: 'Abu Bakor Siddik — AI-Powered Web Developer',
    description:
      'Computer Science student and AI-powered web developer building modern web applications with Next.js, React, and the MERN stack.',
    siteName: 'Abu Bakor Siddik',
    images: [{ url: '/profile/profile.png', width: 1200, height: 630, alt: 'Abu Bakor Siddik' }],
  },
}

export const viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0f' },
  ],
}

const themeInit = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;document.documentElement.classList.toggle('dark',d);}catch(e){document.documentElement.classList.add('dark');}})();`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jetbrainsMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
