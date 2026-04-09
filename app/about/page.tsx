import { StatsCounter } from '@/components/blocks/StatsCounter'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function AboutPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Built for people who respect the craft.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Iron & Ink is a dark, modern shop where technique matters and the vibe stays calm. We
              treat a cut like a repeatable process: consult, structure, blend, detail, finish—so
              you leave sharp and stay sharp.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/team"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
              >
                Meet the Team
              </a>
              <a
                href="/gallery"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
              >
                View Gallery
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our story</h2>
            <p className="mt-3 text-muted-foreground">
              A barbershop designed like a studio—focused, intentional, and built for repeatable
              results. We’re not chasing trends; we’re building cuts that fit real schedules and
              real grow-out.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Precision over trends',
                description:
                  'We’ll do modern styles—but we never sacrifice structure and grow-out for hype. If it can’t hold shape, we won’t sell it.',
              },
              {
                title: 'Ritual-grade experience',
                description:
                  'Hot towels, tonics, and a finish that feels like a reset, not an errand. The vibe stays calm so the work stays clean.',
              },
              {
                title: 'Education included',
                description:
                  'You leave knowing what product to use and how to style in under five minutes—so the cut looks right every day, not just in the chair.',
              },
            ].map((i) => (
              <div
                key={i.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">{i.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{i.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              The numbers behind the craft
            </h2>
            <p className="mt-3 text-muted-foreground">
              Consistency comes from reps and standards. These aren’t vanity stats—this is what
              keeps the work clean week after week.
            </p>
          </div>

          <div className="mt-10">
            <StatsCounter
              stats={[
                { label: 'Avg. consultation', value: '3–5', suffix: ' min' },
                { label: 'Signature services weekly', value: '120+', suffix: '' },
                { label: 'Tools sanitized', value: 'Every', suffix: ' client' },
                { label: 'Return rate', value: 'High', suffix: '' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">The space</h2>
            <p className="mt-3 text-muted-foreground">
              Low light, clean stations, and a soundtrack that doesn’t fight the conversation. It’s
              designed to feel like a reset—focused, comfortable, and quietly premium.
            </p>
          </div>

          <div className="mt-10">
            <ParallaxScroll images={['/images/about/shop-01.jpg', '/images/about/shop-02.jpg', '/images/about/shop-03.jpg']} />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Come in once. You’ll get it."
            description="Book a chair and experience the difference a real process makes."
            ctaLabel="Book Now"
            ctaHref="/booking"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/services">
              Services & pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
