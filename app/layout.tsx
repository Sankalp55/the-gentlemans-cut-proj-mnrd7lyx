import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NavbarFloating } from '@/components/blocks/NavbarFloating'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ironvale Barbers — Premium Haircuts, Beards & Hot Towel Shaves',
  description:
    'A dark, modern barbershop focused on precision cuts, beard grooming, hair coloring, hot towel shaves, and scalp treatments. Book online and get sharp.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <NavbarFloating
          logo="IRONVALE"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Team', href: '/team' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Book"
          ctaHref="/booking"
        />
        <main className="min-h-screen">{children}</main>
        <FooterMultiColumn
          brand="Ironvale Barbers"
          description="Precision cuts. Ritual shaves. Modern craft. Ironvale is a calm, dark barbershop built around consultation, disciplined technique, and finishes that last—so you leave sharp and stay sharp."
          columns={[
            {
              title: 'Ironvale Barbers',
              links: [
                { label: 'Services & Pricing', href: '/services' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Team', href: '/team' },
              ],
            },
            {
              title: 'Visit',
              links: [
                { label: 'Booking', href: '/booking' },
                { label: 'Contact', href: '/contact' },
                { label: 'About', href: '/about' },
              ],
            },
            {
              title: 'Policies',
              links: [
                { label: 'Late arrivals (10 min grace)', href: '/booking#policies' },
                { label: 'Cancellations (12 hours)', href: '/booking#policies' },
              ],
            },
          ]}
          copyright="© 2026 Ironvale Barbers. All rights reserved."
        />
      </body>
    </html>
  )
}
