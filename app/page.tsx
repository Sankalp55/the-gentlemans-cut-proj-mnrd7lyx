import { HeroLamp } from '@/components/blocks/HeroLamp'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { PricingTable } from '@/components/blocks/PricingTable'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'

export default function HomePage() {
  return (
    <div>
      <HeroLamp
        headline="A dark, modern barbershop built on ritual and precision."
        subheadline="Cuts, shaves, color, and scalp care—crafted with discipline. Book in seconds. Walk out sharp."
        primaryCta={{ label: 'Book an Appointment', href: '/booking' }}
        secondaryCta={{ label: 'View Services & Pricing', href: '/services' }}
      />

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <LogoCloud
            headline="Trusted by locals, recommended by professionals."
            logos={[
              { name: 'CITY WEEKENDER', imageUrl: '/images/logos/city-weekender.svg' },
              { name: 'GROOMING GUILD', imageUrl: '/images/logos/grooming-guild.svg' },
              { name: 'THE DAILY EDIT', imageUrl: '/images/logos/the-daily-edit.svg' },
              { name: 'URBAN STYLE MAP', imageUrl: '/images/logos/urban-style-map.svg' },
              { name: 'LOCAL LEGENDS', imageUrl: '/images/logos/local-legends.svg' },
              { name: 'THE CHAIR REPORT', imageUrl: '/images/logos/the-chair-report.svg' },
            ]}
          />
          <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-3xl">
            We’re proud to be a neighborhood shop with a premium standard. Whether you’re coming in for a
            weekly taper, a full ritual cut, or a clean straight-razor finish, our goal is the same: a
            predictable, high-quality experience you can trust.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FeaturesCards3D
            badge="The Ironvale Standard"
            headline="What makes Ironvale different"
            subheadline="A premium experience without the pretension—just craft, comfort, and consistency."
            features={[
              {
                title: 'Consult-first approach',
                description:
                  'We map face shape, growth patterns, and lifestyle before the first snip—so the cut looks right in the chair and at week four.',
              },
              {
                title: 'Ritual hot towel finish',
                description:
                  'Steam towel, essential oil option, and a clean neckline every time. It’s the reset that makes the whole service feel complete.',
              },
              {
                title: 'Scalp & hair health',
                description:
                  'Treatments that reduce buildup, calm irritation, and support healthy growth—without overpromising or pushing products.',
              },
              {
                title: 'Color done right',
                description:
                  'Natural blends, gray coverage, and tone correction with low-damage techniques and honest expectations.',
              },
              {
                title: 'Beard architecture',
                description:
                  'Shape, density balancing, and line work that photographs clean while still growing out naturally.',
              },
              {
                title: 'On-time, no chaos',
                description:
                  'Tight scheduling, quick check-in, and clear service timing—so you can plan your day around your appointment.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <StickyScrollReveal
            content={[
              {
                title: '1. Quick booking',
                description:
                  'Choose a service, barber, and time. You’ll get an instant request receipt and a quick confirmation by text or email.',
              },
              {
                title: '2. Consult + plan',
                description:
                  'We align on length, shape, and maintenance. Bring a reference photo—or just describe the vibe. We’ll translate it into a cut that fits your hairline and routine.',
              },
              {
                title: '3. Craft session',
                description:
                  'Precision cutting, detailing, and optional hot towel ritual. We move deliberately: clean sections, controlled blending, and multiple detail checks.',
              },
              {
                title: '4. Style + product match',
                description:
                  'We teach your finish—blow-dry direction, product amount, and technique—so it looks as good at home as it did leaving the shop.',
              },
              {
                title: '5. Aftercare notes',
                description:
                  'Simple, realistic routine suggestions to keep the cut sharp longer, plus timing guidance for your next visit.',
              },
            ]}
          />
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
          <TestimonialsAnimated
            headline="Clients who keep coming back"
            subheadline="Consistency is the real luxury."
            testimonials={[
              {
                quote:
                  'Best fade I’ve had in years—clean lines, no rush, and it grows out perfectly. The consult made a bigger difference than I expected.',
                name: 'Marcus T.',
                role: 'Signature Cut',
                company: 'Regular client',
                imageUrl: '/images/testimonials/marcus.jpg',
              },
              {
                quote:
                  'The hot towel shave is a full reset. Smooth finish and zero irritation. They took prep seriously and it shows.',
                name: 'Eli R.',
                role: 'Hot Towel Shave',
                company: 'First visit',
                imageUrl: '/images/testimonials/eli.jpg',
              },
              {
                quote:
                  'They nailed my gray blend—looks natural, not dyed. I left with a plan for maintenance instead of a sales pitch.',
                name: 'Damon K.',
                role: 'Hair Coloring',
                company: 'Color client',
                imageUrl: '/images/testimonials/damon.jpg',
              },
              {
                quote:
                  'Beard shaping finally fits my face. Sharp but not overdone, and the line work still looks clean a week later.',
                name: 'Noah S.',
                role: 'Beard Grooming',
                company: 'Monthly client',
                imageUrl: '/images/testimonials/noah.jpg',
              },
            ]}
          />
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
                  'Limited walk-ins are possible, but booking is recommended to guarantee a time and barber—especially evenings and Saturdays.',
              },
              {
                question: 'How should I prepare for a color service?',
                answer:
                  'Arrive with clean, dry hair when possible. For major changes, book a consult first so we can match tone, timing, and expectations.',
              },
              {
                question: 'What’s included in a hot towel shave?',
                answer:
                  'Hot towel prep, straight-razor shave, soothing balm, and post-shave care guidance. Please mention sensitivities or irritation in your notes.',
              },
              {
                question: 'Can I combine beard grooming with a haircut?',
                answer:
                  'Yes—select a haircut and add beard grooming in booking, or request it in chair if time allows. We’ll always confirm timing before we start.',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="Ready to look sharper this week?"
        description="Book now—choose your barber, lock your time, and walk in confident."
        ctaLabel="Book Now"
        ctaHref="/booking"
      />
    </div>
  )
}
