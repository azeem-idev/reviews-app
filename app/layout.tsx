import './globals.css'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Logo from '@/assets/logo.png'

export const metadata: Metadata = {
  title: 'FlexLiving – Reviews Dashboard',
  description: 'Manager dashboard and property reviews.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white border-b border-gray-200">
          <div className="container-xl py-4 flex items-center justify-between">
            <Link href="/dashboard" className="py-1.5">
              <Image src={Logo} alt="FlexLiving Logo" width={120} height={30} />
            </Link>
            <nav className="text-sm text-gray-500 flex items-center gap-6">
              <Link href="/dashboard" className="hover:text-gray-900">Dashboard</Link>
              <Link href="/properties" className="hover:text-gray-900">Properties</Link>
            </nav>
          </div>
        </header>
        <main className="container-xl py-8">{children}</main>
      </body>
    </html>
  )
}
