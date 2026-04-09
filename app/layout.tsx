import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NavbarMinimal } from '@/components/blocks/NavbarMinimal'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Iron & Ink Barbers — Premium Haircuts, Beards & Hot Towel Shaves',
  description:
    'A premium dark-vibe barbershop offering haircuts, fades, beard grooming, styling, hair coloring, hot towel shaves, and scalp treatments. Book your chair at Iron & Ink.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <NavbarMinimal
          logo="Iron & Ink Barbers"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Team', href: '/team' },
            { label: 'Booking', href: '/booking' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Book Now"
          ctaHref="/booking"
        />

        <main>{children}</main>

        <FooterMultiColumn
          brand="Iron & Ink Barbers"
          description="Precision cuts. Ritual-grade shaves. Unapologetically sharp. A dark, modern shop built around consultation, clean technique, and a finish that holds up."
          columns={[
            {
              title: 'Services',
              links: [
                { label: 'Haircuts & Fades', href: '/services#services' },
                { label: 'Beard Grooming', href: '/services#services' },
                { label: 'Hot Towel Shaves', href: '/services#services' },
                { label: 'Scalp Treatments', href: '/services#services' },
                { label: 'Pricing', href: '/services#pricing' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Team', href: '/team' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Booking', href: '/booking' },
                { label: 'Contact', href: '/contact' },
              ],
            },
            {
              title: 'Visit',
              links: [
                { label: 'Hours: Mon–Fri 10–7', href: '/contact#details' },
                { label: 'Sat 10–6 • Sun 11–4', href: '/contact#details' },
                { label: '123 Steel Street, Suite B', href: '/contact#details' },
                { label: '(555) 012-0199', href: '/contact#details' },
              ],
            },
          ]}
          copyright="© 2026 Iron & Ink Barbers. All rights reserved."
        />
      </body>
    </html>
  )
}
