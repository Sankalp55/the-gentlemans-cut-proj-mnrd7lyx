import { TeamGrid } from '@/components/blocks/TeamGrid'
import { CTASparkles } from '@/components/blocks/CTASparkles'

export default function TeamPage() {
  return (
    <div>
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground">Appointments recommended</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-foreground">
            Barbers who obsess over the small stuff.
          </h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Different specialties, one standard: clean work and calm confidence. Pick your barber by
            craft—or choose “No preference” and we’ll match you based on your goal.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="/booking"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium"
            >
              Choose Your Barber
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-foreground font-medium"
            >
              Ask for a Recommendation
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <TeamGrid
            headline="Meet the barbers"
            subheadline="Pick by specialty or let us match you based on your goal."
            members={[
              {
                name: 'Rafael “Rafe” Cruz',
                role: 'Master Barber • Fades & Texture',
                bio: 'Known for clean transitions and natural texture that doesn’t fall flat after day two. Rafe focuses on silhouette first, then builds the blend so it reads sharp in any lighting.',
                imageUrl: '/images/team/rafe.jpg',
              },
              {
                name: 'Malik Johnson',
                role: 'Barber • Beard Mapping & Shaves',
                bio: 'Precision beard shaping with soft, natural lines—plus hot towel shaves built for sensitive skin. Malik is meticulous about prep so the finish is close without irritation.',
                imageUrl: '/images/team/malik.jpg',
              },
              {
                name: 'Kenji Sato',
                role: 'Stylist-Barber • Scissor Work & Styling',
                bio: 'Scissor-first craftsmanship for classic silhouettes and modern movement with minimal product. Kenji is the go-to for medium-length shaping and natural parts.',
                imageUrl: '/images/team/kenji.jpg',
              },
              {
                name: 'Elena Varga',
                role: 'Color Specialist • Tone & Gray Blending',
                bio: 'Subtle, believable color work—gray blending and tone refinement that looks like you, upgraded. Elena keeps results natural so it grows out clean and doesn’t read “dyed.”',
                imageUrl: '/images/team/elena.jpg',
              },
            ]}
          />

          <div className="mt-10 rounded-xl border border-border bg-card/70 p-6">
            <h3 className="text-xl font-semibold text-foreground">How to choose</h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <p>
                If you want the sharpest blend and a tight silhouette, book with Rafe. If your goal
                is a beard that looks structured but natural, Malik is your move.
              </p>
              <p>
                For classic scissor work, medium-length shaping, and styling education, book Kenji.
                For gray blending or tone refresh, request Elena (consult may be required).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our standard</h2>
            <p className="mt-3 text-muted-foreground">
              What you can expect every time you book—regardless of who’s behind the chair.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'No-rush appointments',
                description:
                  'We protect time for detail work and a clean finish—especially on fades and beard lines.',
              },
              {
                title: 'Hygiene-first workflow',
                description:
                  'Sanitization, fresh blades, and clean stations. Tools are treated as part of the craft.',
              },
              {
                title: 'Education included',
                description:
                  'You leave knowing what to do at home—product, technique, and a routine that takes minutes.',
              },
              {
                title: 'Consistency',
                description:
                  'Notes on your cut so your next visit hits the same. Same plan, same standard.',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-8">
            <p className="text-sm text-muted-foreground">Featured feedback</p>
            <p className="mt-4 text-xl md:text-2xl font-semibold text-foreground">
              “I’ve never had a shop keep my cut so consistent. They remember what we did last time
              and it’s always on point.”
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Jordan L. • Client • Monthly booking</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['“Malik’s shave is the only one that doesn’t wreck my skin.”', 'Theo M. • Client'],
                [
                  '“Kenji nailed my scissor cut—natural movement, no helmet hair.”',
                  'Aiden W. • Client',
                ],
              ].map(([quote, by]) => (
                <div key={by} className="rounded-xl border border-border bg-muted p-5">
                  <p className="text-foreground">{quote}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{by}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <CTASparkles
            headline="Pick a barber—or we’ll match you."
            description="Tell us your goal and we’ll pair you with the right hands."
            ctaLabel="Book with a Barber"
            ctaHref="/booking"
          />
          <div className="mt-6 text-center">
            <a className="text-sm text-muted-foreground underline underline-offset-4" href="/contact">
              Ask for a recommendation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
