import { PricingTable } from '@/components/blocks/PricingTable'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function ServicesPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">
              Pricing is per service. Add-ons available.
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-foreground">
              Services built for sharp lines and clean grow-out.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Transparent pricing, premium products, and a finish that feels intentional. If you’re
              not sure what to choose, book “Signature” and we’ll tailor the details during your
              consultation.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/booking"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
              >
                Book a Service
              </a>
              <a
                href="/services#pricing"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
              >
                Jump to Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What we do</h2>
            <p className="mt-3 text-muted-foreground">
              Core services with clear outcomes—no vague menus. Each appointment starts with a quick
              consult to align on shape, maintenance, and finish.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Haircuts',
                description:
                  'Classic, modern, fades, tapers, and scissor work with a clean neckline finish.',
                duration: '30–45 min',
                bestFor: 'Fresh shape + easy maintenance',
              },
              {
                title: 'Beard Grooming',
                description:
                  'Beard mapping, shaping, trimming, and conditioning for a natural, structured look.',
                duration: '20–30 min',
                bestFor: 'Defined lines without harsh edges',
              },
              {
                title: 'Hair Styling',
                description:
                  'Blow-dry, texture work, and product selection matched to your hair type.',
                duration: '15–30 min',
                bestFor: 'Events + daily routine upgrade',
              },
              {
                title: 'Hair Coloring',
                description:
                  'Gray blending, tone refresh, and subtle enhancements (consult required).',
                duration: '60–120 min',
                bestFor: 'Natural-looking color correction',
              },
              {
                title: 'Hot Towel Shaves',
                description:
                  'Steam + towel + straight razor technique for a close, calm finish.',
                duration: '30–45 min',
                bestFor: 'Smooth shave with less irritation',
              },
              {
                title: 'Scalp Treatments',
                description:
                  'Detox, exfoliation, and massage to reduce buildup and improve scalp comfort.',
                duration: '30–45 min',
                bestFor: 'Dryness, itch, or product buildup',
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg border border-border bg-background/40 p-3">
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="mt-1 font-medium text-foreground">{s.duration}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/40 p-3">
                    <p className="text-xs text-muted-foreground">Best for</p>
                    <p className="mt-1 font-medium text-foreground">{s.bestFor}</p>
                  </div>
                </div>
                <a
                  href="/booking"
                  className="mt-6 inline-flex text-sm font-medium text-foreground underline underline-offset-4"
                >
                  Book this service
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <PricingTable
            headline="Pricing"
            subheadline="Choose a standalone service or a combo for best value. Final pricing may vary slightly for length/density or extended detail work—always confirmed before we start."
            tiers={[
              {
                name: 'Essential',
                price: '$35–$45',
                period: 'per visit',
                features: ['Haircut (classic or taper)', 'Neckline cleanup', 'Style finish'],
                ctaLabel: 'Book Essential',
                ctaHref: '/booking?service=essential',
              },
              {
                name: 'Signature',
                price: '$60–$75',
                period: 'per visit',
                highlighted: true,
                features: [
                  'Haircut (fade/scissor)',
                  'Beard grooming',
                  'Hot towel finish',
                  'Product recommendation',
                ],
                ctaLabel: 'Book Signature',
                ctaHref: '/booking?service=signature',
              },
              {
                name: 'Ritual',
                price: '$90–$140',
                period: 'per visit',
                features: [
                  'Haircut + beard or shave',
                  'Scalp treatment or hot towel shave',
                  'Extended consultation',
                  'Detail work + longer finish',
                ],
                ctaLabel: 'Book Ritual',
                ctaHref: '/booking?service=ritual',
              },
            ]}
          />

          <div className="mt-12 rounded-xl border border-border bg-muted p-6">
            <h3 className="text-xl font-semibold text-foreground">À la carte quick list</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer to build your own appointment? Use this list as a baseline and add notes in the
              booking form.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {[
                ['Haircut (Classic)', '$35'],
                ['Haircut (Fade / Skin Fade)', '$45'],
                ['Beard Grooming', '$25'],
                ['Hot Towel Shave', '$40'],
                ['Scalp Treatment', '$45'],
                ['Hair Styling (Add-on)', '$15'],
                ['Gray Blending / Color (Consult)', 'From $65'],
              ].map(([item, price]) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-lg border border-border bg-card/70 px-4 py-3"
                >
                  <span className="text-foreground">{item}</span>
                  <span className="font-medium text-foreground">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Add-ons & upgrades</h2>
            <p className="mt-3 text-muted-foreground">
              Dial in the details—small upgrades, big difference. Add these in your booking notes or
              ask in the chair.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Lineup refresh',
                description: 'Quick edge cleanup between cuts for a sharper outline.',
              },
              {
                title: 'Beard conditioning',
                description: 'Hot towel + conditioner for softer hair and calmer skin.',
              },
              {
                title: 'Texture + matte finish',
                description: 'Product matched to density and hold preference—no greasy shine.',
              },
              {
                title: 'Scalp detox boost',
                description: 'Extra exfoliation for heavy product buildup or itchy scalp days.',
              },
            ].map((a) => (
              <div
                key={a.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">{a.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Not sure what to book?"
            description='Choose “Signature” and we’ll tailor the details during your consultation.'
            ctaLabel="Book Signature"
            ctaHref="/booking?service=signature"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/contact">
              Ask a question instead
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
