import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function BookingPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Book your chair.</h1>
            <p className="mt-4 text-muted-foreground">
              Request a time window—our team confirms quickly. No accounts, no friction. If you’re
              booking color, we may confirm with a quick consult first.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#booking-form"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
              >
                Start Booking
              </a>
              <a
                href="/services#pricing"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="booking-form" className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <ContactForm
            headline="Booking request"
            subheadline="Client-side form submission (no database). We’ll confirm by email or text during business hours."
            contactInfo={[
              { label: 'Hours', value: 'Mon–Fri 10–7 • Sat 10–6 • Sun 11–4' },
              { label: 'Phone', value: '(555) 012-0199 (example number)' },
              { label: 'Email', value: 'hello@ironandink.barber (example email)' },
            ]}
          />

          <aside className="space-y-6">
            <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">What happens next</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>We review your service + preferred time windows</li>
                <li>We confirm by text/email with a specific time</li>
                <li>You can add-to-calendar after confirmation</li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">Before you arrive</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-5">
                <li>Bring 1–2 reference photos (optional)</li>
                <li>Avoid heavy oils before a shave</li>
                <li>Arrive 5 minutes early for consultation</li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">Tip for faster confirmation</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Include at least two time windows (for example: “Thu 4–7pm, Fri 10am–1pm”) and note
                your preferred barber if you have one. The more flexible the windows, the quicker we
                can lock your chair.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Policies that keep things smooth
            </h2>
            <p className="mt-3 text-muted-foreground">
              Clear expectations so we can focus on the craft—and keep everyone’s schedule on time.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '12-hour cancellation',
                description: 'Cancel early so another client can take the slot.',
              },
              {
                title: 'Late arrivals',
                description:
                  'We may need to shorten services to respect the next booking. Message us if you’re running behind.',
              },
              {
                title: 'Color consults',
                description:
                  'Color services may require a quick consult before confirmation to align on tone and timing.',
              },
              {
                title: 'Skin sensitivity',
                description:
                  'Tell us about irritation history so we adjust products and technique—especially for shaves.',
              },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Booking FAQ"
            subheadline="Fast answers for common booking questions."
            items={[
              {
                question: 'Do I pay online?',
                answer:
                  'Payment is handled in-shop. Your booking request reserves a time pending confirmation.',
              },
              {
                question: 'Can I request the same cut as last time?',
                answer:
                  'Yes—add a note and we’ll reference your previous cut details to keep things consistent.',
              },
              {
                question: 'Do you do kids’ cuts?',
                answer:
                  'We do, depending on the child’s comfort level. Add a note with age and any sensitivities and we’ll confirm.',
              },
              {
                question: 'Can I book a group?',
                answer:
                  'Yes—use the notes field with names and services, and we’ll coordinate timing across chairs.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Want the quickest option?"
            description="Book “Signature” and we’ll tailor it in the chair."
            ctaLabel="Book Signature"
            ctaHref="/booking?service=signature"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/contact">
              Contact the shop
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
