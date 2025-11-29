import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Baodan RAG App',
  description: 'Insurance policy RAG system built with Next.js and Tailwind CSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
