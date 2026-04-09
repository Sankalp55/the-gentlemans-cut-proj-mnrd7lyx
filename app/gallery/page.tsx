import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function GalleryPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Proof lives in the details.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Fades, scissor work, beard lines, and razor finishes—captured in our low-light lounge
              aesthetic. Photos are representative of recent work and finishing standards.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/booking"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
              >
                Book Your Look
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
              >
                Services & Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Recent work</h2>
            <p className="mt-3 text-muted-foreground">
              A rotating selection of in-chair finishes—built around clean transitions, balanced
              silhouettes, and edges that don’t look “drawn on.”
            </p>
          </div>

          <div className="mt-10">
            <ParallaxScroll
              images={[
                '/images/gallery/fade-01.jpg',
                '/images/gallery/scissor-01.jpg',
                '/images/gallery/beard-01.jpg',
                '/images/gallery/shave-01.jpg',
                '/images/gallery/color-01.jpg',
                '/images/gallery/taper-01.jpg',
                '/images/gallery/beard-02.jpg',
                '/images/gallery/style-01.jpg',
                '/images/gallery/scalp-01.jpg',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              How a finish gets built
            </h2>
            <p className="mt-3 text-muted-foreground">
              A consistent process so results look intentional—not accidental. This is why our cuts
              photograph well and grow out clean.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              ['Consult', 'Reference, face shape, growth direction, and maintenance preference.'],
              ['Structure', 'Set weight lines and silhouette before blending.'],
              ['Blend', 'Controlled transitions and symmetry checks under multiple angles.'],
              ['Detail', 'Edges, neckline, beard mapping, and texture refinement.'],
              ['Finish', 'Towel, tonic, and product matched to your routine.'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-5 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Clients notice the difference.
            </h2>
            <p className="mt-3 text-muted-foreground">Consistency is the real flex.</p>
          </div>

          <InfiniteMovingCards
            direction="right"
            speed="slow"
            items={[
              {
                quote:
                  'Lighting in the shop is honest—if it looks good here, it looks good anywhere.',
                name: 'Noah P.',
                title: 'Client',
              },
              {
                quote: 'They don’t rush the blend. That’s why it grows out clean.',
                name: 'Samir A.',
                title: 'Client',
              },
              {
                quote: 'Beard line is sharp but not drawn-on. Perfect.',
                name: 'Chris J.',
                title: 'Client',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Bring a reference—or just bring your hair."
            description="We’ll translate your vibe into a cut that fits your head and your week."
            ctaLabel="Book an Appointment"
            ctaHref="/booking"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/team">
              Meet the team
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
