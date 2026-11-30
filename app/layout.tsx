import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

export const metadata: Metadata = {
  title: 'localfab.now — 3D Print Estimator Demo',
  description:
    'Demo: upload an STL, OBJ, or 3MF file, preview it in 3D, and get an instant print estimate.',
  keywords: ['3D printing', 'print estimate', 'STL', 'OBJ', '3MF', 'FDM printing'],
  authors: [{ name: '3E8 Robotics' }],
  openGraph: {
    title: 'localfab.now — 3D Print Estimator Demo',
    description: 'Demo: upload a 3D model and get an instant print estimate.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'localfab.now — 3D Print Estimator Demo',
    description: 'Demo: upload a 3D model and get an instant print estimate.',
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_spaceMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
