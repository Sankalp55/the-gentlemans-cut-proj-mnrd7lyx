import Link from 'next/link'
import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'
import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'

export default function ContactPage() {
  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">Contact</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Questions, special requests, or group bookings?
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Send a message and we’ll get back quickly. For appointments, use Booking to lock a time—then
              we’ll confirm the details by text or email.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Go to Booking
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                Services & Pricing
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">What to message us about</h2>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Group / wedding bookings (date + headcount + time window)</li>
                <li>• Color questions and consult requests</li>
                <li>• Accessibility needs or skin sensitivities</li>
                <li>• Gift cards (digital)</li>
              </ul>
            </div>
          </div>

          <div>
            <ContactForm
              headline="Send a message"
              subheadline="Client-side form only. We reply by email."
              contactInfo={[
                { label: 'Email', value: 'hello@ironvalebarbers.example' },
                { label: 'Phone', value: '(555) 019-2044' },
                { label: 'Address', value: '112 Ironvale Ave, Suite B' },
              ]}
            />
            <p className="mt-4 text-xs text-muted-foreground">
              For the fastest appointment response, submit a booking request instead of a general message.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Shop details</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Everything you need to find us and plan your visit.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We’re easy to reach, easy to park near, and built for on-time appointments. If you’re coming
              for a shave or color, mention sensitivities or goals in advance so we can prep properly.
            </p>
          </div>

          <div className="mt-10">
            <BentoGrid>
              <BentoGridItem
                title="Address"
                description={'112 Ironvale Ave, Suite B\nYour City, ST 00000'}
              />
              <BentoGridItem
                title="Hours"
                description={'Mon–Fri: 10am–7pm\nSat: 9am–6pm\nSun: Closed'}
              />
              <BentoGridItem title="Phone" description="(555) 019-2044" />
              <BentoGridItem
                title="Parking"
                description="Street parking + paid lot behind the building."
              />
            </BentoGrid>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Quick answers"
            subheadline="Common contact questions."
            items={[
              {
                question: 'Do you do group or wedding bookings?',
                answer:
                  'Yes. Send your date, headcount, and preferred time window and we’ll propose a plan.',
              },
              {
                question: 'Can I request a specific style?',
                answer:
                  'Absolutely—share a reference photo link and we’ll adapt it to your hair and maintenance level.',
              },
              {
                question: 'Do you offer gift cards?',
                answer: 'Yes—digital gift cards are available by request.',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="Want the fastest response?"
        description="Use Booking for appointments—Contact for everything else."
        ctaLabel="Book Now"
        ctaHref="/booking"
      />
    </div>
  )
}
