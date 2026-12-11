import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/PageHero'
import { HERO_IMAGES } from '@/lib/heroImages'

export const metadata: Metadata = {
  title: 'Privacybeleid reisplanner',
  description:
    'Welke gegevens de reisplanner van Meet the Locals gebruikt, waar ze staan, hoe lang ze bewaard worden en wat je rechten zijn.',
  alternates: { canonical: '/reisplanner/privacy' },
}

const BIJGEWERKT = '11 december 2026'

function Blok({ kop, children }: { kop: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-forest/15 py-10 first:border-t-0 first:pt-0">
      <h2 className="t-h3 mb-4">{kop}</h2>
      <div className="t-body space-y-4 text-text-muted [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-text-dark [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  )
}

export default function PrivacyReisplannerPage() {
  return (
    <main>
      <PageHero
        title="Privacybeleid"
        subtitle="Wat de reisplanner met je gegevens doet, in gewone taal."
        image={HERO_IMAGES.kaart}
        height="md"
        breadcrumbs={[
          { name: 'Reisplanner', href: '/reisplanner' },
          { name: 'Privacybeleid', href: '/reisplanner/privacy' },
        ]}
      />

      <div className="footer-ready mx-auto max-w-[1400px] px-6 py-20 md:py-28 lg:px-10">
        <div className="max-w-[1000px]">
          <p className="t-lead mb-12 text-text-muted">
            Dit beleid gaat over de reisplanner op reis.meetthelocals.nl. Ik houd het kort en eerlijk: ik verzamel
            alleen wat de planner nodig heeft om te werken, en ik verkoop niets door. Laatst bijgewerkt op {BIJGEWERKT}.
          </p>

          <Blok kop="Wie ik ben">
            <p>
              De reisplanner is van Meet the Locals, onderdeel van The Daley Edit, de eenmanszaak van Daley Jansen
              (KvK 84818883). Ik ben verantwoordelijk voor je gegevens in de planner. Vragen stel je via{' '}
              <a href="mailto:hello@meetthelocals.nl" className="text-forest underline underline-offset-4">
                hello@meetthelocals.nl
              </a>
              .
            </p>
          </Blok>

          <Blok kop="Welke gegevens de planner gebruikt">
            <ul>
              <li>
                <strong>Je account:</strong> je e-mailadres en, als je een wachtwoord gebruikt, een versleutelde
                versie daarvan. Ik kan je wachtwoord zelf niet zien.
              </li>
              <li>
                <strong>Inloggen met Google:</strong> je naam, je e-mailadres, je profielfoto en een vast nummer dat
                Google aan je account geeft. Meer vraagt de planner niet aan Google.
              </li>
              <li>
                <strong>Wat je zelf invult:</strong> je reizen, route, vluchten, hotels, kosten, lijsten en ideeën, en
                de reisgenoten die je toevoegt met hun naam en eventueel hun geboortedatum. Die geboortedatum gebruikt
                de planner alleen om de leeftijd bij vertrek uit te rekenen, voor het verschil tussen volwassene, kind
                en baby.
              </li>
              <li>
                <strong>Technische gegevens:</strong> je IP-adres en het tijdstip van een verzoek, zoals elke server
                die tijdelijk bijhoudt om storingen en misbruik op te sporen.
              </li>
            </ul>
            <p>
              Voeg je gegevens van anderen toe, zoals de naam en geboortedatum van een reisgenoot of je kind, doe dat
              dan alleen als zij of hun ouders dat goed vinden.
            </p>
          </Blok>

          <Blok kop="Waarvoor ik ze gebruik">
            <p>
              Alleen om de planner te laten werken: je laten inloggen, je reizen bewaren zodat je ze op elk apparaat
              terugziet, en de functies uitvoeren waar je zelf om vraagt. Ik gebruik je gegevens niet voor reclame,
              maak geen profiel van je en verkoop of verhuur niets. De grondslag is de overeenkomst: je gebruikt de
              planner en ik zorg dat die werkt.
            </p>
          </Blok>

          <Blok kop="Gegevens van Google">
            <p>
              Wat de planner via Google krijgt (naam, e-mailadres, profielfoto en accountnummer), gebruik ik alleen om
              je account te herkennen en je in te laten loggen. Ik deel het met niemand, gebruik het niet voor
              reclame en gebruik het niet om AI-modellen mee te trainen. Het gebruik van deze gegevens houdt zich aan
              de{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest underline underline-offset-4"
              >
                Google API Services User Data Policy
              </a>
              , inclusief de eisen voor beperkt gebruik (Limited Use). De planner leest niets uit je Gmail, agenda,
              Drive of andere Google-diensten. Je kunt de toegang altijd intrekken op{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest underline underline-offset-4"
              >
                myaccount.google.com/permissions
              </a>
              .
            </p>
          </Blok>

          <Blok kop="Waar je gegevens staan">
            <p>
              Je account en je reizen staan in een eigen database op een server van Hetzner in Duitsland, die ik zelf
              beheer. Alleen jij kunt je eigen reizen zien: de database laat elk account alleen zijn eigen gegevens
              lezen. Je browser bewaart daarnaast een kopie, zodat de planner ook werkt als je even geen verbinding
              hebt.
            </p>
            <p>Voor een paar functies gaat er iets naar een andere dienst:</p>
            <ul>
              <li>
                <strong>Google Maps:</strong> als je een plaats of hotel zoekt, gaat je zoekterm naar Google om de
                juiste plek te vinden. De kaartjes in de planner komen ook van Google Maps.
              </li>
              <li>
                <strong>Claude van Anthropic:</strong> als je de link van een vlucht of hotel plakt, gaat die link naar
                Claude, dat er de maatschappij, de data en de prijs uit leest. Anthropic zit in de Verenigde Staten en
                gebruikt wat via de API binnenkomt niet om zijn modellen te trainen. Je naam en je reizen gaan daar niet
                naartoe, alleen de link.
              </li>
              <li>
                <strong>Lettertypen en pictogrammen:</strong> de letters komen van Adobe Fonts en de kleine
                pictogrammen van websites van Google. Daarvoor ziet die dienst je IP-adres.
              </li>
            </ul>
          </Blok>

          <Blok kop="Hoe lang ik ze bewaar">
            <p>
              Zolang je account bestaat. Elke nacht maak ik een reservekopie van de database, die 30 dagen bewaard
              blijft op een opslagdienst van Hetzner in Duitsland en op een eigen opslagapparaat in Nederland. Daarnaast
              bewaar ik per maand één kopie, een jaar lang. Laat je je account verwijderen, dan is alles na die termijnen
              ook uit de reservekopieën verdwenen.
            </p>
          </Blok>

          <Blok kop="Cookies en tracking">
            <p>
              De planner gebruikt geen trackingcookies en geen advertentienetwerken. Je browser bewaart alleen wat
              nodig is om ingelogd te blijven en je reizen te tonen. Dat staat in de opslag van je eigen browser en
              verdwijnt als je uitlogt of die opslag wist.
            </p>
          </Blok>

          <Blok kop="Je rechten">
            <p>
              Je mag je gegevens altijd inzien, laten verbeteren, laten verwijderen of in een bestand meekrijgen. Een
              kopie van al je reizen maak je zelf via Instellingen, Exporteren. Wil je je account en alles erin laten
              verwijderen, of iets anders van bovenstaande, mail dan naar{' '}
              <a href="mailto:hello@meetthelocals.nl" className="text-forest underline underline-offset-4">
                hello@meetthelocals.nl
              </a>
              . Ik reageer binnen een maand. Ben je het niet eens met hoe ik met je gegevens omga, dan kun je een
              klacht indienen bij de{' '}
              <a
                href="https://autoriteitpersoonsgegevens.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest underline underline-offset-4"
              >
                Autoriteit Persoonsgegevens
              </a>
              .
            </p>
          </Blok>

          <Blok kop="Veranderingen">
            <p>
              Verandert er iets aan hoe de planner met gegevens omgaat, dan pas ik deze pagina aan en zet ik de nieuwe
              datum bovenaan. Bij grote veranderingen laat ik het je in de planner weten.
            </p>
          </Blok>

          <p className="t-body mt-6 text-text-muted">
            <Link href="/reisplanner" className="text-forest underline underline-offset-4">
              Terug naar de reisplanner
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
