import Link from 'next/link'
import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAVortex } from '@/components/blocks/CTAVortex'
import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'

export default function BookingPage() {
  return (
    <div>
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm text-muted-foreground">Booking</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Book your appointment in under a minute.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Choose service, barber, and time. Add notes for your goal—fade height, length on top, beard
              shape, or color tone. This is a request form; we confirm by text or email so timing stays
              realistic and on schedule.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="#booking-form"
                className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
              >
                Start Booking
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground"
              >
                View Pricing
              </Link>
            </div>

            <div className="mt-10 rounded-3xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h2 className="text-base font-semibold text-foreground">Shop hours & location</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="text-foreground font-medium">Address:</span> 112 Ironvale Ave, Suite B,
                  Your City, ST 00000
                </p>
                <p>
                  <span className="text-foreground font-medium">Hours:</span> Mon–Fri 10am–7pm • Sat 9am–6pm
                  • Sun Closed
                </p>
                <p>
                  <span className="text-foreground font-medium">Phone:</span> (555) 019-2044
                </p>
                <p className="text-xs text-muted-foreground">
                  If you’re running late, call as soon as you can. We’ll do our best to accommodate while
                  respecting the next client’s time.
                </p>
              </div>
            </div>
          </div>

          <div id="booking-form" className="scroll-mt-28">
            <ContactForm
              headline="Booking request"
              subheadline="Client-side form only. We’ll confirm by text or email."
              contactInfo={[
                { label: 'Text/Call', value: '(555) 019-2044' },
                { label: 'Address', value: '112 Ironvale Ave, Suite B' },
                { label: 'Hours', value: 'Mon–Fri 10–7 • Sat 9–6' },
              ]}
            />
            <p className="mt-4 text-xs text-muted-foreground">
              Tip: Add a reference photo link in “Notes” or include it in your message so we can match the
              vibe quickly.
            </p>
          </div>
        </div>
      </section>

      <section id="policies" className="py-16 md:py-24 px-4 md:px-8 bg-muted scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Policies</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Policies that keep things smooth
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Clear, fair, and designed to respect everyone’s time. Our goal is a calm shop with on-time
              starts—these policies help us keep it that way.
            </p>
          </div>

          <div className="mt-10">
            <BentoGrid>
              <BentoGridItem
                title="Late arrivals"
                description="A 10-minute grace window. After that, we may need to shorten the service or reschedule to stay fair to the next client."
              />
              <BentoGridItem
                title="Cancellations"
                description="Please cancel 12+ hours ahead so we can offer the slot to someone else and keep the schedule moving."
              />
              <BentoGridItem
                title="Color consults"
                description="For big changes, we confirm tone and timing before your session. This prevents rushed work and protects hair health."
              />
              <BentoGridItem
                title="Skin sensitivity"
                description="Tell us about irritation or allergies—especially before shaves—so we can adjust prep and products."
              />
            </BentoGrid>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Booking questions"
            subheadline="Everything you need before you arrive."
            items={[
              {
                question: 'Is this an instant confirmation?',
                answer:
                  'This form sends a request. We confirm by text/email with the final time and barber so we can keep services on schedule.',
              },
              {
                question: 'Can I change my service when I arrive?',
                answer:
                  'Often yes, if time allows. If you’re unsure, book a Signature Cut and add notes—then we’ll tailor the details during your consult.',
              },
              {
                question: 'Do you accept card and cash?',
                answer: 'Yes—both accepted. Tips are appreciated but never expected.',
              },
              {
                question: 'What if I’m not sure which barber to pick?',
                answer:
                  'Choose “No preference” and describe your goal. We’ll match you based on specialty and availability.',
              },
            ]}
          />
        </div>
      </section>

      <CTAVortex
        headline="Walk in sharp. Leave sharper."
        description="Your next cut is one request away."
        ctaLabel="Send Request"
        ctaHref="#booking-form"
      />
    </div>
  )
}
