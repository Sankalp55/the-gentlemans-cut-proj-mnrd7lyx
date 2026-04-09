import Link from 'next/link'
import { PricingTable } from '@/components/blocks/PricingTable'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'
import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'

export default function ServicesPage() {
  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">Services & Pricing</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Services that respect the craft—and your time.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              We keep pricing transparent and service timing realistic. Every haircut includes a consult,
              clean detailing, and a finish you can recreate at home. Add-ons are available in chair when
              time allows—just tell us your goal.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Book a Service
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                See Gallery
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">What’s included</h2>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Consult-first planning (face shape, growth pattern, routine)</li>
                <li>• Clean sectioning and disciplined blending</li>
                <li>• Neckline detail and finish</li>
                <li>• Styling guidance (hold, sheen, and technique)</li>
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Timing varies by hair density and service selection. If you’re unsure, book a Signature Cut
                and add notes—we’ll tailor the details during your consult.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-muted p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">Popular add-ons</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Add these during booking or request them in chair (availability depends on schedule).
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { t: 'Beard Grooming', d: 'Shape + line-up + conditioning • from $30' },
                { t: 'Scalp Treatment', d: 'Exfoliation + detox mask • $35' },
                { t: 'Hot Towel Finish', d: 'Comfort ritual + neck shave (when applicable)' },
                { t: 'Styling Session', d: 'Learn your finish • $25' },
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
          <PricingTable
            headline="Core services"
            subheadline="Choose your level: essential, signature, or ritual."
            tiers={[
              {
                name: 'Essential Cut',
                price: '$45',
                period: 'per visit',
                features: [
                  'Consult & style plan',
                  'Precision cut + neckline cleanup',
                  'Blow-dry & finish',
                  '15-min buffer for on-time service',
                ],
                ctaLabel: 'Book Essential',
                ctaHref: '/booking?service=essential-cut',
              },
              {
                name: 'Signature Cut',
                price: '$60',
                period: 'per visit',
                features: [
                  'Everything in Essential',
                  'Enhanced blending & texture',
                  'Eyebrow tidy (optional)',
                  'Product match + styling tips',
                ],
                ctaLabel: 'Book Signature',
                ctaHref: '/booking?service=signature-cut',
                highlighted: true,
              },
              {
                name: 'Ritual Cut',
                price: '$75',
                period: 'per visit',
                features: [
                  'Everything in Signature',
                  'Hot towel ritual',
                  'Neck shave with soothing balm',
                  'Longer consult for shape planning',
                ],
                ctaLabel: 'Book Ritual',
                ctaHref: '/booking?service=ritual-cut',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Menu</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Grooming menu
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Mix and match—build your perfect appointment. If you’re booking multiple services, add a note
              with your goal so we can confirm timing and pair you with the right barber.
            </p>
          </div>

          <div className="mt-10">
            <BentoGrid>
              <BentoGridItem
                title="Beard Grooming"
                description="Shape, line-up, bulk reduction, and beard conditioning. From $30 • 25–35 min."
              />
              <BentoGridItem
                title="Hair Styling Session"
                description="Learn your finish: blow-dry, product, and technique. $25 • 15 min add-on."
              />
              <BentoGridItem
                title="Hair Coloring"
                description="Gray blending, coverage, tone correction, and natural finishes. From $85 • consult required."
              />
              <BentoGridItem
                title="Hot Towel Shave"
                description="Classic straight-razor shave with hot towel prep. $55 • 35–45 min."
              />
              <BentoGridItem
                title="Scalp Treatment"
                description="Exfoliation + detox mask to reduce buildup and itch. $35 • 20 min add-on."
              />
              <BentoGridItem
                title="Kids Cut (10 & under)"
                description="Patient, clean cuts with a quick finish. $35 • 25 min."
              />
            </BentoGrid>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Service questions"
            subheadline="Quick answers before you book."
            items={[
              {
                question: 'Do you take walk-ins?',
                answer:
                  'Limited walk-ins are possible, but booking is recommended to guarantee a time and barber.',
              },
              {
                question: 'How should I prepare for a color service?',
                answer:
                  'Arrive with clean, dry hair when possible. For major changes, book a consult first so we can match tone and expectations.',
              },
              {
                question: 'What’s included in a hot towel shave?',
                answer:
                  'Hot towel prep, straight-razor shave, soothing balm, and post-shave care guidance.',
              },
              {
                question: 'Can I combine beard grooming with a haircut?',
                answer:
                  'Yes—select a haircut and add beard grooming in booking, or request it in chair if time allows.',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="Not sure what to choose?"
        description="Book a Signature Cut—then we’ll tailor the details during your consult."
        ctaLabel="Book Signature"
        ctaHref="/booking?service=signature-cut"
      />
    </div>
  )
}
