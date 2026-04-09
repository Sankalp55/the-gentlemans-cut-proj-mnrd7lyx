import { HeroWaves } from '@/components/blocks/HeroWaves'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function HomePage() {
  return (
    <div>
      <HeroWaves
        badge="Premium barbershop • Dark lounge energy"
        headline="A modern barbershop built like a ritual."
        subheadline="Cuts, fades, shaves, and scalp care—executed with surgical precision. Dark lounge energy. Clean results. Zero shortcuts."
        primaryCta={{ label: 'Book a Chair', href: '/booking' }}
        secondaryCta={{ label: 'View Services & Pricing', href: '/services' }}
      />

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { label: 'Walk-ins', value: 'Limited' },
              { label: 'Avg. service time', value: '30–60 min' },
              { label: 'Signature finish', value: 'Hot towel + tonic' },
            ].map((h) => (
              <div
                key={h.label}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm"
              >
                <p className="text-sm text-muted-foreground">{h.label}</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">{h.value}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  We keep the schedule realistic so detail work doesn’t get rushed—especially on fades,
                  beard mapping, and straight-razor finishes.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <LogoCloud
            headline="Trusted by locals who care about details."
            logos={[
              { name: 'City Style Guide', imageUrl: '/images/logos/city-style-guide.svg' },
              { name: 'The Daily Ledger', imageUrl: '/images/logos/daily-ledger.svg' },
              { name: 'Northside Weekly', imageUrl: '/images/logos/northside-weekly.svg' },
              { name: 'Grooming Index', imageUrl: '/images/logos/grooming-index.svg' },
              { name: 'Black Apron Society', imageUrl: '/images/logos/black-apron-society.svg' },
            ]}
          />
          <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
            Whether you’re a monthly regular or you’re fixing a cut that didn’t land elsewhere, our
            approach is the same: consult fast, cut clean, and finish in a way that grows out sharp.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FeaturesCards3D
            badge="Craft, not commodity"
            headline="Every appointment is built to hold up."
            subheadline="Consultation, clean technique, and a finish that looks intentional in any light—day one through week three."
            features={[
              {
                title: 'Consult-first approach',
                description:
                  'Face shape, growth patterns, and lifestyle guide the cut—then we lock the plan before the first snip.',
              },
              {
                title: 'Fade architecture',
                description:
                  'Crisp transitions and controlled weight lines for a silhouette that reads sharp from every angle.',
              },
              {
                title: 'Beard mapping',
                description:
                  'Neckline, cheek line, and density balancing—no harsh edges, no patchy surprises.',
              },
              {
                title: 'Hot towel ritual',
                description:
                  'Steam, towel, and glide—softens hair and calms skin before the blade touches down.',
              },
              {
                title: 'Scalp health',
                description:
                  'Detox, massage, and targeted treatments to reduce buildup and improve comfort.',
              },
              {
                title: 'Clean tools, always',
                description:
                  'Sanitized stations, fresh blades, and hygienic workflow—non-negotiable.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A smoother booking flow—without the noise.
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              Request a time window, tell us what you’re after, and we confirm quickly. No accounts.
              No back-and-forth threads. Just a clean handoff from request → confirmation.
            </p>
          </div>

          <StickyScrollReveal
            content={[
              {
                title: 'Choose your service',
                description:
                  'Pick haircut, beard, shave, color, styling, or scalp treatment—then add upgrades if you want the extra detail work.',
              },
              {
                title: 'Select a barber (optional)',
                description:
                  'Match by specialty: fades, classic scissor work, beard mastery, or color. Or choose “No preference” and we’ll place you.',
              },
              {
                title: 'Request a time',
                description:
                  'Submit two or three time windows that work. We confirm by text/email during business hours.',
              },
              {
                title: 'Get confirmation',
                description:
                  'You’ll receive a confirmation message with the details. Add-to-calendar links are optional after confirmation.',
              },
            ]}
          />

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Google Calendar', 'Apple Calendar (ICS)', 'SMS Confirmation', 'Email Confirmation'].map(
              (b) => (
                <div
                  key={b}
                  className="rounded-xl border border-border bg-card/80 backdrop-blur p-4 text-sm text-foreground shadow-sm"
                >
                  {b}
                  <div className="mt-2 text-xs text-muted-foreground">
                    Simple, manual-friendly confirmations—built for real shops, not bloated portals.
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              The kind of feedback you earn.
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              Regulars come back for consistency: sharp lines, calm skin, and a cut that still looks
              right when the week gets busy.
            </p>
          </div>

          <InfiniteMovingCards
            direction="left"
            speed="normal"
            items={[
              {
                quote:
                  'Best fade I’ve had in years—clean lines, smooth blend, and it still looks sharp weeks later.',
                name: 'Marcus R.',
                title: 'Client • Skin fade + lineup',
              },
              {
                quote:
                  'The hot towel shave is next-level. Calm skin, no irritation, and the finish is unreal.',
                name: 'Evan S.',
                title: 'Client • Hot towel shave',
              },
              {
                quote:
                  'They actually listen. Consultation was quick but thorough, and the cut fits my head shape perfectly.',
                name: 'Dylan K.',
                title: 'Client • Scissor cut',
              },
              {
                quote:
                  'Beard shaping is surgical. Clean cheeks, natural neckline, and it grows out nicely.',
                name: 'Andre T.',
                title: 'Client • Beard grooming',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <FAQAccordion
            headline="Questions, answered straight."
            subheadline="Policies, prep, and what to expect when you sit in the chair."
            items={[
              {
                question: 'Do you take walk-ins?',
                answer:
                  'Limited walk-ins are available depending on the day and staffing. Booking ahead is the best way to lock your time—especially for fades, shaves, and color consults.',
              },
              {
                question: 'How should I prep for a haircut or shave?',
                answer:
                  'Arrive with clean hair if possible. For shaves, avoid heavy oils or thick balms right before your appointment so the towel and lather can do their job.',
              },
              {
                question: 'What if I’m not sure what style I want?',
                answer:
                  'Bring 1–2 reference photos. We’ll recommend a shape that fits your growth pattern, hair density, and maintenance preference (weekly touch-ups vs. longer grow-out).',
              },
              {
                question: 'Do you offer beard and haircut combos?',
                answer:
                  'Yes—combo services are available on the Services page and can be selected during booking. They’re designed to balance head shape and beard density together.',
              },
              {
                question: 'What’s your cancellation policy?',
                answer:
                  'Please cancel at least 12 hours in advance so we can offer the slot to another client. If you’re running late, message us—sometimes we can adjust the service.',
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Ready for a cut that actually holds up?"
            description="Book your chair and walk out dialed-in—every detail, finished."
            ctaLabel="Book Now"
            ctaHref="/booking"
          />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prefer to choose your hands first? Meet the barbers on the Team page, then book with a
            specialty in mind.
          </p>
        </div>
      </section>
    </div>
  )
}
