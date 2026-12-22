import { PhotoCard } from '@/components/ui/PhotoCard'
import { SectionHeader } from '@/components/ui/SectionHeader'

/**
 * "Wat je hier vindt" op de homepage: drie fotokaarten met tekst op de foto,
 * om en om een andere organische hoek. Vervangt de pastelkaartjes; gekozen op
 * 5 december 2026 uit vijf proefvarianten.
 */

const ITEMS = [
  {
    title: 'Lokale adresjes',
    text: 'De fijnste eetadresjes en verborgen plekken, zelf ontdekt en gefotografeerd.',
    href: '/blog',
    image: '/media/over-durian-mural.webp',
    alt: 'Daley op een krukje voor een muurschildering van een durianstal',
  },
  {
    title: 'Onbekende plekken',
    text: 'De stille dorpen, uitzichten en hoeken die de toeristische route links laat liggen.',
    href: '/bestemmingen',
    image: '/media/over-puglia-steeg.webp',
    alt: 'Daley in een wit steegje in een dorp in Apulië',
  },
  {
    title: 'Reisfotografie',
    text: 'Mijn werk als fotograaf, en de plekken zoals ik ze door de lens zag.',
    href: '/fotografie',
    image: '/media/over-fotograaf-kust.webp',
    alt: 'Daley fotografeert de kust van Paracas in Peru',
  },
]

export function WatJeHierVindt() {
  return (
    // De nieuwsbrief eronder heeft zelf al ruimte bovenin, vandaar de kleine onderkant.
    <section className="relative bg-cream pb-8 pt-24 md:pb-12 md:pt-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeader title="Wat je hier vindt" align="center" className="mb-14 md:mb-16" />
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
