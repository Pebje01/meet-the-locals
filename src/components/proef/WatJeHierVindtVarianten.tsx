import type { ReactNode } from 'react'
import { OrganicEdge } from '@/components/OrganicEdge'
import { PhotoCard } from '@/components/ui/PhotoCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TintedCard, type TintedCardTone } from '@/components/ui/TintedCard'

/**
 * Proefvarianten voor de sectie "Wat je hier vindt" op de homepage.
 * Index 0 is het huidige ontwerp met de pastelkaartjes. Tijdelijk, zie VariantSwitch.
 */

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

const ITEMS: {
  title: string
  text: string
  href: string
  image: string
  alt: string
  tone: TintedCardTone
  icon: (cls: string) => ReactNode
}[] = [
  {
    title: 'Lokale adresjes',
    text: 'De fijnste eetadresjes en verborgen plekken, zelf ontdekt en gefotografeerd.',
    href: '/blog',
    image: '/media/over-durian-mural.webp',
    alt: 'Daley op een krukje voor een muurschildering van een durianstal',
    tone: 'water',
    icon: (cls) => (
      <svg {...ICON_PROPS} className={cls}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: 'Onbekende plekken',
    text: 'De stille dorpen, uitzichten en hoeken die de toeristische route links laat liggen.',
    href: '/bestemmingen',
    image: '/media/over-puglia-steeg.webp',
    alt: 'Daley in een wit steegje in een dorp in Apulië',
    tone: 'sand',
    icon: (cls) => (
      <svg {...ICON_PROPS} className={cls}>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    title: 'Reisfotografie',
    text: 'Mijn werk als fotograaf, en de plekken zoals ik ze door de lens zag.',
    href: '/fotografie',
    image: '/media/over-fotograaf-kust.webp',
    alt: 'Daley fotografeert de kust van Paracas in Peru',
    tone: 'accent',
    icon: (cls) => (
      <svg {...ICON_PROPS} className={cls}>
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <circle cx="12" cy="11" r="4" />
        <circle cx="20" cy="6" r="1" fill="currentColor" />
      </svg>
    ),
  },
]

const BLOBS = ['blob-1', 'blob-2', 'blob-3']
const TITLE = 'Wat je hier vindt'

/** Zelfde ruimte als de huidige sectie: de nieuwsbrief eronder heeft zelf al ruimte bovenin. */
const CREME = 'relative bg-cream pb-8 pt-24 md:pb-12 md:pt-32'

/* ── 0. Huidig ── */
function Huidig() {
  return (
    <section className={CREME}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} align="center" className="mb-14 md:mb-16" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {ITEMS.map((item) => (
            <TintedCard key={item.title} icon={item.icon('h-8 w-8')} title={item.title} text={item.text} tone={item.tone} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 1. Groene kaarten ── */
function GroeneKaarten() {
  return (
    <section className={CREME}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} align="center" className="mb-14 md:mb-16" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`relative card-lift natural-shadow-box bg-forest p-8 lg:p-10 ${i % 2 ? 'organic-card-alt' : 'organic-card'}`}
            >
              <div aria-hidden className="grain-layer" />
              <div className="relative z-10">
                <div className={`mb-7 flex h-16 w-16 items-center justify-center bg-accent text-cream ${BLOBS[i]}`}>
                  {item.icon('h-7 w-7')}
                </div>
                <h3 className="t-card mb-3 text-cream">{item.title}</h3>
                <p className="t-body text-cream/75">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 2. Foto's ── */
function Fotos() {
  return (
    <section className={CREME}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} align="center" className="mb-14 md:mb-16" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {ITEMS.map((item, i) => (
            <PhotoCard
              key={item.title}
              href={item.href}
              image={item.image}
              alt={item.alt}
              title={item.title}
              aspect="aspect-[4/5]"
              shape={i % 2 ? 'organic-img-alt' : 'organic-img'}
              sizes="(max-width: 768px) 100vw, 33vw"
            >
              <p className="t-body mt-2 text-cream/85">{item.text}</p>
            </PhotoCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 3. Open, zonder kaarten ── */
function Open() {
  return (
    <section className={CREME}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} className="mb-12 md:mb-16" />
        <div className="grid grid-cols-1 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`py-9 md:px-10 md:py-2 md:first:pl-0 md:last:pr-0 ${
                i > 0 ? 'border-t border-forest/15 md:border-l md:border-t-0' : ''
              }`}
            >
              <div className={`relative mb-7 flex h-20 w-20 items-center justify-center overflow-hidden bg-accent text-cream ${BLOBS[i]}`}>
                <div aria-hidden className="grain-layer" />
                <span className="relative z-10">{item.icon('h-8 w-8')}</span>
              </div>
              <h3 className="t-h3 mb-3 text-forest">{item.title}</h3>
              <p className="t-lead text-text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 4. Groene band ── */
function GroeneBand() {
  return (
    <section className="noise-overlay relative overflow-hidden bg-forest pb-32 pt-24 text-cream md:pb-44 md:pt-28">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title={TITLE} tone="light" className="mb-12 md:mb-16" />
        <div className="grid grid-cols-1 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`py-9 md:px-10 md:py-2 md:first:pl-0 md:last:pr-0 ${
                i > 0 ? 'border-t border-cream/15 md:border-l md:border-t-0' : ''
              }`}
            >
              <div className={`mb-7 flex h-16 w-16 items-center justify-center bg-accent text-cream ${BLOBS[i]}`}>
                {item.icon('h-7 w-7')}
              </div>
              <h3 className="t-h3 mb-3 text-cream">{item.title}</h3>
              <p className="t-lead text-cream/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        <OrganicEdge fill="var(--color-cream)" className="h-[50px] md:h-[80px]" />
      </div>
    </section>
  )
}

export const WAT_JE_HIER_VINDT_LABELS = ['Huidig', 'Groene kaarten', "Foto's", 'Open', 'Groene band']

export const watJeHierVindtVarianten = () => [
  <Huidig key="0" />,
  <GroeneKaarten key="1" />,
  <Fotos key="2" />,
  <Open key="3" />,
  <GroeneBand key="4" />,
]
