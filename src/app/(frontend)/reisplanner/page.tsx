import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/PageHero'
import { Button } from '@/components/ui/Button'
import { HERO_IMAGES } from '@/lib/heroImages'

const APP_URL = 'https://reis.meetthelocals.nl'

export const metadata: Metadata = {
  title: 'Reisplanner',
  description:
    'De reisplanner van Meet the Locals: route, vluchten, hotels, kosten en lijsten van je reis op één plek, op je telefoon en op je laptop.',
  openGraph: {
    title: 'Reisplanner | Meet the Locals',
    description: 'Route, vluchten, hotels, kosten en lijsten van je reis op één plek.',
  },
  alternates: { canonical: '/reisplanner' },
}

const onderdelen = [
  {
    kop: 'Route en kaart',
    tekst:
      'Zet je stops op volgorde met het aantal nachten. De data rekenen vanzelf door en elke plek staat op de kaart, van de hele bestemming tot je hotel.',
  },
  {
    kop: 'Vluchten en hotels',
    tekst:
      'Plak de link van een ticket of hotel en de planner haalt de gegevens op. Zet opties naast elkaar en vink aan wat je kiest.',
  },
  {
    kop: 'Kosten',
    tekst:
      'Alles wat je uitgeeft of nog gaat uitgeven in één overzicht, met een raming per dag en wat het per persoon kost.',
  },
  {
    kop: 'Lijsten en ideeën',
    tekst:
      'Wat je nog moet regelen, wat er mee moet in de koffer en de plekken die je onderweg niet wilt missen.',
  },
]

export default function ReisplannerPage() {
  return (
    <main>
      <PageHero
        title="Reisplanner"
        subtitle="Je hele reis op één plek: route, vluchten, hotels, kosten en lijsten."
        image={HERO_IMAGES.bestemmingen}
        breadcrumbs={[{ name: 'Reisplanner', href: '/reisplanner' }]}
      />

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:py-32 lg:px-10">
        <div className="max-w-[1000px]">
          <h2 className="t-h2 mb-6">
            Plannen zoals ik zelf <span className="text-accent">reis</span>
          </h2>
          <p className="t-lead mb-10 text-text-muted">
            Voor mijn eigen reizen hield ik alles bij in losse lijstjes, mails en tabbladen. Daarom maakte ik deze
            planner. Je logt in met je e-mailadres of met je Google-account, en je reizen staan dan op je telefoon
            en je laptop tegelijk.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={APP_URL} variant="accent" arrow="diagonal">
              Open de reisplanner
            </Button>
            <Button href="/reisplanner/privacy" variant="outline">
              Privacybeleid
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {onderdelen.map((o, i) => (
            <div
              key={o.kop}
              className={`relative overflow-hidden bg-forest p-8 text-cream md:p-10 ${i % 2 ? 'organic-card-alt' : 'organic-card'}`}
            >
              <div aria-hidden className="grain-layer" />
              <div className="relative z-10">
                <h3 className="t-h3 mb-3 text-cream">{o.kop}</h3>
                <p className="t-body text-cream/70">{o.tekst}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="footer-ready bg-cream-dark">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-24 lg:px-10">
          <div className="max-w-[1000px]">
            <h2 className="t-h3 mb-4">Wat er met je gegevens gebeurt</h2>
            <p className="t-body text-text-muted">
              Je reizen staan op een eigen server in Duitsland en zijn alleen voor jou zichtbaar. Log je in met Google,
              dan gebruik ik alleen je naam en e-mailadres om je account te herkennen. Ik verkoop niets door en er zit
              geen reclame in de planner. Hoe het precies zit, lees je in het{' '}
              <Link href="/reisplanner/privacy" className="text-link text-forest underline underline-offset-4">
                privacybeleid
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
