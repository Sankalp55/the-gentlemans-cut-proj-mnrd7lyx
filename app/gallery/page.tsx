import Link from 'next/link'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function GalleryPage() {
  const images = [
    '/images/gallery/fade-01.jpg',
    '/images/gallery/beard-01.jpg',
    '/images/gallery/shave-01.jpg',
    '/images/gallery/color-01.jpg',
    '/images/gallery/style-01.jpg',
    '/images/gallery/scalp-01.jpg',
    '/images/gallery/fade-02.jpg',
    '/images/gallery/lineup-01.jpg',
  ]

  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">Gallery</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Work that speaks in sharp lines and clean blends.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              A selection of recent cuts, beards, shaves, and color finishes—shot in natural barbershop
              light. Bring a reference you like and we’ll tailor it to your hair type, hairline, and
              maintenance level.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Book a Look
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                Services & Pricing
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">How to use the gallery</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Save 1–2 photos that match your goal (length, fade height, beard shape, or color tone).
                During the consult we’ll translate the reference into something that suits your growth
                patterns and looks clean as it grows out.
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Note: Results vary by density, texture, and starting length. We’ll always set expectations
                before we start.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-muted p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">Common requests we see</h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { t: 'Low / Mid Fade', d: 'Clean blend with a natural grow-out plan.' },
                { t: 'Textured Crop', d: 'Movement up top with controlled edges.' },
                { t: 'Beard Blend', d: 'Seamless transition from sideburn to beard.' },
                { t: 'Gray Blend', d: 'Natural tone—never “shoe polish.”' },
              ].map((x) => (
                <div
                  key={x.t}
                  className="rounded-2xl border border-border bg-card/80 backdrop-blur p-4 shadow-sm hover:shadow-md transition-shadow"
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
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Recent transformations</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              A few recent finishes
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Cuts, beards, shaves, and color—captured in real shop lighting. If you want a specific look,
              include a reference link in your booking notes.
            </p>
          </div>

          <div className="mt-10">
            <ParallaxScroll images={images} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Details matter</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              The difference shows up in the small things.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We don’t chase trends at the expense of structure. The goal is a cut that looks intentional
              from every angle—and still looks good weeks later.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                t: 'Blend control',
                d: 'We build transitions gradually—no harsh steps, no rushed fades.',
              },
              {
                t: 'Line work',
                d: 'Neckline and beard lines are finished with intention for a clean grow-out.',
              },
              {
                t: 'Texture & movement',
                d: 'We cut for how your hair behaves, not just how it looks in the chair.',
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
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <InfiniteMovingCards
            direction="left"
            speed="normal"
            items={[
              {
                quote:
                  'Best fade I’ve had in years—clean lines, no rush, and it grows out perfectly.',
                name: 'Marcus T.',
                title: 'Signature Cut',
              },
              {
                quote:
                  'The hot towel shave is a full reset. Smooth finish and zero irritation.',
                name: 'Eli R.',
                title: 'Hot Towel Shave',
              },
              {
                quote: 'They nailed my gray blend—looks natural, not dyed.',
                name: 'Damon K.',
                title: 'Hair Coloring',
              },
              {
                quote: 'Beard shaping finally fits my face. Sharp but not overdone.',
                name: 'Noah S.',
                title: 'Beard Grooming',
              },
            ]}
          />
          <p className="mt-6 text-sm text-muted-foreground max-w-3xl">
            We keep the vibe calm and the standard high. If you’re switching shops, tell us what you liked
            (and didn’t) about your last cut—we’ll build a plan that fits.
          </p>
        </div>
      </section>

      <CTAVortex
        headline="See something you want?"
        description="Bring a reference photo—we’ll tailor it to your hair type and routine."
        ctaLabel="Book with a Reference"
        ctaHref="/booking"
      />
    </div>
  )
}
