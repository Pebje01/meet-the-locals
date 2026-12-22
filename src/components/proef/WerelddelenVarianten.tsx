import Image from 'next/image'
import Link from 'next/link'
import { ContinentMap } from '@/components/home/ContinentMap'
import { OrganicEdge } from '@/components/OrganicEdge'
import { PhotoCard } from '@/components/ui/PhotoCard'
import { SectionHeader } from '@/components/ui/SectionHeader'

/**
 * Proefvarianten voor de sectie "Ontdek de werelddelen" op de homepage.
 * Index 0 is het huidige ontwerp. Tijdelijk, zie VariantSwitch.
 */

const TITLE = 'Ontdek de werelddelen'

/** De huidige pillen, inclusief Oceanië. */
const PILLEN = [
  { label: 'Europa', value: 'europe' },
  { label: 'Azië', value: 'asia' },
  { label: 'Afrika', value: 'africa' },
  { label: 'Noord-Amerika', value: 'north-america' },
  { label: 'Zuid-Amerika', value: 'south-america' },
  { label: 'Oceanië', value: 'oceania' },
]

/**
 * Werelddelen waar Daley geweest is, met de landen uit de bestemmingenslider.
 * Oceanië staat er niet in: daar is nog geen reis of verhaal van.
 */
const WERELDDELEN = [
  {
    label: 'Azië',
    value: 'asia',
    landen: 'Japan, Indonesië, Maleisië, Thailand',
    image: '/media/over-tempel-lantaarns.webp',
    alt: 'Daley op de trap van een Chinese tempel met lantaarns in Kuala Lumpur',
  },
  {
    label: 'Europa',
    value: 'europe',
    landen: 'Italië, Spanje, Duitsland, Noorwegen',
    image: '/media/como-italia086-correct.webp',
    alt: 'Het Comomeer in Italië',
  },
  {
    label: 'Zuid-Amerika',
    value: 'south-america',
    landen: 'Peru',
    image: '/media/Peru_daley-4.webp',
    alt: 'Daley bij het bord van Machu Picchu Pueblo in Peru',
  },
  {
    label: 'Afrika',
    value: 'africa',
    landen: 'Marokko',
    image: '/media/DSC_3088-scaled.webp',
    alt: 'Daley voor de blauwe muur van de Jardin Majorelle in Marrakesh',
  },
  {
    label: 'Noord-Amerika',
    value: 'north-america',
    landen: 'New York',
    image: '/media/over-new-york.webp',
    alt: 'Daley op Times Square in New York',
  },
]

/** Numerieke landcodes van de landen waar Daley geweest is, voor de kaart. */
const BEZOCHT = ['380', '724', '276', '578', '360', '392', '458', '764', '504', '604', '840']

const href = (value: string) => `/blog?werelddeel=${value}`

/* ── 0. Huidig ── */
function Huidig() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,520px)_1fr] lg:items-center lg:gap-16">
          <h2 className="t-h2 text-forest">{TITLE}</h2>
          <div className="relative min-h-[145px] max-w-[620px] overflow-hidden md:min-h-[165px]">
            <div className="pointer-events-none absolute -inset-6 opacity-85" aria-hidden="true">
              <ContinentMap />
            </div>
            <div className="relative z-10 flex min-h-[145px] flex-wrap items-center gap-3 md:min-h-[165px]">
              {PILLEN.map((item) => (
                <Link
                  key={item.value}
                  href={href(item.value)}
                  className="pill whitespace-nowrap bg-cream-dark/75 text-forest/80 backdrop-blur-[1px] hover:bg-accent hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 1. Fotokaarten ── */
function Fotokaarten() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} link={{ href: '/bestemmingen', label: 'Alle bestemmingen' }} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {WERELDDELEN.map((item, i) => (
            <PhotoCard
              key={item.value}
              href={href(item.value)}
              image={item.image}
              alt={item.alt}
              title={item.label}
              aspect="aspect-[3/4]"
              shape={i % 2 ? 'organic-img-alt' : 'organic-img'}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className={i === WERELDDELEN.length - 1 ? 'col-span-2 md:col-span-1' : ''}
            >
              <p className="mt-1.5 text-[15px] leading-snug text-cream/80">{item.landen}</p>
            </PhotoCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 2. Grote lijst ── */
function Lijst() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="t-h2 text-forest lg:sticky lg:top-32">{TITLE}</h2>
          </div>
          <ul className="border-t border-forest/15 lg:col-span-8">
            {WERELDDELEN.map((item, i) => (
              <li key={item.value} className="border-b border-forest/15">
                <Link
                  href={href(item.value)}
                  className="group relative flex items-center gap-5 py-6 md:gap-8 md:py-7"
                >
                  {/* Klein beeld, alleen op telefoon en tablet */}
                  <span
                    className={`relative h-16 w-16 shrink-0 overflow-hidden md:hidden ${i % 2 ? 'organic-img-alt' : 'organic-img'}`}
                  >
                    <Image src={item.image} alt="" fill className="object-cover" sizes="64px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className="t-h2 block text-forest transition-colors duration-300 group-hover:text-accent"
                      style={{ fontFamily: 'var(--h-font)', WebkitTextStroke: 'var(--h-stroke) currentColor' }}
                    >
                      {item.label}
                    </span>
                    <span className="t-body mt-1 block text-text-muted">{item.landen}</span>
                  </span>
                  {/* Groot beeld dat op hover verschijnt */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute right-24 top-1/2 z-10 hidden aspect-[4/3] w-60 -translate-y-1/2 rotate-3 scale-95 overflow-hidden opacity-0 natural-shadow-box transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 md:block ${
                      i % 2 ? 'organic-img-alt' : 'organic-img'
                    }`}
                  >
                    <Image src={item.image} alt="" fill className="object-cover" sizes="240px" />
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── 3. Groene kaart ── */
function GroeneKaart() {
  return (
    <section className="noise-overlay relative overflow-hidden bg-forest pb-24 pt-28 text-cream md:pb-32 md:pt-36">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="t-h2 mb-4 text-cream">{TITLE}</h2>
            <p className="t-lead mb-8 text-cream/70">In het oranje de landen waar ik al ben geweest.</p>
            <div className="flex flex-wrap gap-2.5">
              {WERELDDELEN.map((item) => (
                <Link
                  key={item.value}
                  href={href(item.value)}
                  className="pill border border-cream/20 bg-cream/5 text-cream hover:border-accent hover:bg-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative lg:col-span-8" aria-hidden="true">
            <ContinentMap
              fill="rgba(245,239,232,0.13)"
              stroke="rgba(42,74,42,0.9)"
              highlight={BEZOCHT}
              highlightFill="var(--color-accent)"
              height={430}
              scale={165}
              center={[12, 22]}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        <OrganicEdge position="top" fill="var(--color-cream)" className="h-[50px] md:h-[80px]" />
        <OrganicEdge fill="var(--color-accent)" className="h-[40px] md:h-[60px]" />
      </div>
    </section>
  )
}

export const WERELDDELEN_LABELS = ['Huidig', 'Fotokaarten', 'Grote lijst', 'Groene kaart']

export const werelddelenVarianten = () => [
  <Huidig key="0" />,
  <Fotokaarten key="1" />,
  <Lijst key="2" />,
  <GroeneKaart key="3" />,
]
