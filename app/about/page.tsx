import Link from 'next/link'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { CTAVortex } from '@/components/blocks/CTAVortex'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'

export default function AboutPage() {
  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">About</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              A modern barbershop with old-world discipline.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Ironvale was built for people who care about detail—without needing a loud room to prove it.
              We focus on consultation, clean technique, and a predictable flow so you can walk in, reset,
              and leave sharper than you arrived.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Explore Services
              </Link>
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                Book Now
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">What “premium” means here</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Premium isn’t marble counters or loud hype. It’s on-time starts, clean tools, deliberate
                blending, and a finish that lasts. It’s being able to say, “I want it sharper,” and knowing
                the barber will understand exactly what that means.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-muted p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">A calm chair, every time</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              The shop is designed to keep attention on the work: controlled lighting, clean stations, and
              a pace that allows for detail checks. Whether you’re here for a taper or a straight-razor
              shave, the experience stays consistent.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { t: 'Consult-first', d: 'We align on shape, length, and maintenance before we start.' },
                { t: 'Discipline', d: 'Technique is practiced weekly—fades, shear work, and shaves.' },
                { t: 'Grow-out plan', d: 'We cut for week 1 and week 4, not just the mirror moment.' },
                { t: 'Comfort', d: 'Conversation optional. Professionalism required.' },
              ].map((x) => (
                <div
                  key={x.t}
                  className="rounded-2xl border border-border bg-card/80 backdrop-blur p-4 shadow-sm"
                >
                  <p className="font-medium text-foreground">{x.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <TracingBeam>
            <div className="max-w-3xl">
              <p className="text-sm text-muted-foreground">Our story</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Craft over hype. Consistency over trends.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Ironvale exists because most people don’t want a complicated grooming routine—they want a
                cut that fits their life, a barber they can trust, and results that hold up after the first
                wash.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  t: 'Built around the chair',
                  d: 'Every choice—lighting, tools, timing—exists to make the cut cleaner and the experience calmer.',
                },
                {
                  t: 'Training never stops',
                  d: 'We practice technique weekly: fades, shear work, beard architecture, and skin-safe shaves.',
                },
                {
                  t: 'A routine you can keep',
                  d: 'We design cuts that look right at day 1 and still hold shape at week 4.',
                },
              ].map((x) => (
                <div
                  key={x.t}
                  className="rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg font-semibold text-foreground">{x.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>
          </TracingBeam>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Measured, not marketed</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              A few numbers that reflect how we work.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We care about the little operational details that make the experience better: on-time starts,
              repeat visits, and disciplined finishing. That’s what keeps the standard consistent.
            </p>
          </div>

          <div className="mt-10">
            <StatsCounter
              stats={[
                { label: 'Average on-time start', value: '94', suffix: '%' },
                { label: 'Repeat client rate', value: '71', suffix: '%' },
                { label: 'Services per week', value: '180', suffix: '+' },
                { label: 'Detail checks per cut', value: '3' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">The space</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Dark, quiet, and built for focus.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The environment is intentional: comfortable chairs, warm lighting, and a layout that keeps
              stations clean and uncluttered. It’s a space designed to feel like a reset, not a rush.
            </p>
          </div>

          <div className="mt-10">
            <ParallaxScroll
              images={[
                '/images/space/chairs.jpg',
                '/images/space/tools.jpg',
                '/images/space/wash.jpg',
              ]}
            />
          </div>
        </div>
      </section>

      <CTAVortex
        headline="Come experience the difference."
        description="Book once. You’ll understand why people stick with us."
        ctaLabel="Book an Appointment"
        ctaHref="/booking"
      />
    </div>
  )
}
