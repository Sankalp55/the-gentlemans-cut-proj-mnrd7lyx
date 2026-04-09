import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function ContactPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Questions? We’re easy to reach.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Ask about services, availability, or color consults. For bookings, use the booking
              form for fastest confirmation—especially if you can include two time windows.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="/booking"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
              >
                Go to Booking
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <ContactForm
            headline="Send a message"
            subheadline="Client-side contact form (no database). We respond during business hours."
            contactInfo={[
              { label: 'Hours', value: 'Mon–Fri 10–7 • Sat 10–6 • Sun 11–4' },
              { label: 'Location', value: '123 Steel Street, Suite B (example address)' },
              { label: 'Phone', value: '(555) 012-0199 (example number)' },
              { label: 'Email', value: 'hello@ironandink.barber (example email)' },
            ]}
          />
        </div>
      </section>

      <section id="details" className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Shop details</h2>
            <p className="mt-3 text-muted-foreground">
              Everything you need before you stop by—hours, location, and the best way to get a fast
              response.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Hours', description: 'Mon–Fri 10–7 • Sat 10–6 • Sun 11–4' },
              { title: 'Location', description: '123 Steel Street, Suite B (example address)' },
              { title: 'Phone', description: '(555) 012-0199 (example number)' },
              { title: 'Email', description: 'hello@ironandink.barber (example email)' },
            ].map((d) => (
              <div
                key={d.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">{d.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-muted p-6">
            <h3 className="text-xl font-semibold text-foreground">Best way to book</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              For the fastest confirmation, use the Booking page and include two time windows. If
              you’re asking about color, include a quick note about current color history and your
              goal (gray blending, tone shift, or refresh).
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Quick answers"
            subheadline="A few common questions before you reach out."
            items={[
              {
                question: 'Do you offer consultations?',
                answer:
                  'Yes. Color services require a consult; hair/beard consults happen at the start of your appointment so we align on shape and maintenance.',
              },
              {
                question: 'Is parking available?',
                answer:
                  'Street parking is available nearby (varies by time). Arrive a few minutes early if you’re coming during peak hours.',
              },
              {
                question: 'Do you sell products?',
                answer:
                  'Yes—select styling and beard products are available in-shop. We’ll recommend what fits your hair type and desired finish (matte vs. natural shine).',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Want the fastest confirmation?"
            description="Use the booking request form and include two time windows."
            ctaLabel="Book a Chair"
            ctaHref="/booking#booking-form"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/team">
              See the team
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
