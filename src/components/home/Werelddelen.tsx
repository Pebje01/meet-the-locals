import { OrganicEdge } from '@/components/OrganicEdge'
import { WerelddeelKaart } from '@/components/home/WerelddeelKaart'

/**
 * "Ontdek de werelddelen" op de homepage: een bosgroene sectie met een
 * klikbare wereldkaart, elk werelddeel in een eigen tint, en knoppen per
 * werelddeel die naar de gefilterde blog gaan. Gekozen op 5 december 2026 uit
 * vier proefvarianten, op 6 december klikbaar en per werelddeel gekleurd.
 */
export function Werelddelen() {
  return (
    <section className="noise-overlay relative overflow-hidden bg-forest pb-24 pt-28 text-cream md:pb-32 md:pt-36">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <WerelddeelKaart />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        <OrganicEdge position="top" fill="var(--color-cream)" className="h-[50px] md:h-[80px]" />
        <OrganicEdge fill="var(--color-accent)" className="h-[40px] md:h-[60px]" />
      </div>
    </section>
  )
}
