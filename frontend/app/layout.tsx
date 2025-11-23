import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GPortal Assistant',
  description: 'Chat assistant for GPortal knowledge base',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

