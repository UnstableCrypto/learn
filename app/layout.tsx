import './globals.css'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Unstable Learn',
  description: 'Learn cryptography and blockchain development',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 200px)', padding: '40px 0' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}