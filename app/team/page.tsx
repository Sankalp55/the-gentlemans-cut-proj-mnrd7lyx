import Link from 'next/link'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function TeamPage() {
  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">Team</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Meet the barbers behind the craft.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Different styles. Same standard: precision, professionalism, and a calm chair. If you’re not
              sure who to book, choose “No preference” and describe your goal—we’ll match you based on
              specialty and timing.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Book Your Barber
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                See Their Work
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">How we work</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Every appointment starts with a consult. We’ll confirm the plan, talk maintenance, and
                choose a finish that fits your daily routine. Conversation is optional—comfort is not.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
                <div className="rounded-2xl border border-border bg-muted p-3">
                  <p className="font-medium text-foreground">Detail checks</p>
                  <p className="mt-1">We pause to check symmetry, weight, and grow-out.</p>
                </div>
                <div className="rounded-2xl border border-border bg-muted p-3">
                  <p className="font-medium text-foreground">On-time flow</p>
                  <p className="mt-1">Scheduling is tight so your chair time stays calm.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-muted p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">Choosing a barber</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Think about your goal more than a trend name. If you want a seamless fade, book Raf. If
              you’re after a natural gray blend or tone correction, book Miles. For straight-razor comfort
              and meticulous prep, book Kenji. For scalp care and maintenance planning, book Andre.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              “Next available” timing is shown during confirmation (static on site).
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <TeamGrid
            headline="Barber profiles"
            subheadline="Specialties help you choose fast—consults always included."
            members={[
              {
                name: 'Rafael “Raf” Delgado',
                role: 'Master Barber',
                bio: 'Known for seamless fades, textured crops, and disciplined detailing. Calm, consult-first chair.',
                imageUrl: '/images/team/raf.jpg',
              },
              {
                name: 'Miles Carter',
                role: 'Color & Style Specialist',
                bio: 'Natural-looking color, gray blending, and styling sessions designed for real routines.',
                imageUrl: '/images/team/miles.jpg',
              },
              {
                name: 'Kenji Sato',
                role: 'Ritual Shave Barber',
                bio: 'Straight-razor craftsmanship with a comfort-first approach and meticulous prep.',
                imageUrl: '/images/team/kenji.jpg',
              },
              {
                name: 'Andre Lewis',
                role: 'Scalp & Grooming',
                bio: 'Focuses on scalp health, beard conditioning, and clean grow-out plans.',
                imageUrl: '/images/team/andre.jpg',
              },
            ]}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Book Raf', href: '/booking?barber=raf', note: 'Specialty: fades & tapers' },
              { name: 'Book Miles', href: '/booking?barber=miles', note: 'Specialty: color & styling' },
              { name: 'Book Kenji', href: '/booking?barber=kenji', note: 'Specialty: hot towel shaves' },
              { name: 'Book Andre', href: '/booking?barber=andre', note: 'Specialty: scalp & maintenance' },
            ].map((x) => (
              <Link
                key={x.name}
                href={x.href}
                className="rounded-2xl border border-border bg-card/80 backdrop-blur p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="font-medium text-foreground">{x.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{x.note}</p>
                <p className="mt-3 text-xs text-muted-foreground">Next available: check confirmation</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <StickyScrollReveal
            content={[
              {
                title: 'Sanitation & tool care',
                description:
                  'Clippers, guards, and stations are cleaned between clients. Tools are maintained daily so they cut clean and stay skin-safe.',
              },
              {
                title: 'Quiet professionalism',
                description:
                  'A calm space—conversation optional, comfort mandatory. We keep the room controlled so the work stays focused.',
              },
              {
                title: 'Education built-in',
                description:
                  'We show you how to style it, not just sell you product. You’ll leave knowing what to do the next morning.',
              },
              {
                title: 'Consistency over trends',
                description:
                  'We tailor trends to your hairline and growth patterns for a better grow-out. The goal is longevity, not a one-day photo.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <InfiniteMovingCards
            direction="right"
            speed="slow"
            items={[
              {
                quote:
                  'Raf’s consult is next level. I finally have a cut that works with my cowlicks.',
                name: 'Jordan P.',
                title: 'Regular client • 9 months',
              },
              {
                quote:
                  'Miles fixed a bad tone from another shop and made it look natural in one session.',
                name: 'Samir A.',
                title: 'Color client • First visit',
              },
              {
                quote:
                  'Kenji’s shave prep is meticulous. I’ve got sensitive skin and left with zero irritation.',
                name: 'Caleb W.',
                title: 'Ritual shave client',
              },
              {
                quote:
                  'Andre gave me a simple scalp routine that actually worked. Less itch, less buildup.',
                name: 'Theo N.',
                title: 'Scalp treatment client',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="Pick a barber—or we’ll match you."
        description="Tell us your goal in the booking notes and we’ll pair you with the best fit."
        ctaLabel="Book & Get Matched"
        ctaHref="/booking"
      />
    </div>
  )
}
