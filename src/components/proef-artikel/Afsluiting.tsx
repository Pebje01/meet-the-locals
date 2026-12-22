import Image from 'next/image'
import { OrganicEdge } from '@/components/OrganicEdge'
import { Button } from '@/components/ui/Button'
import { PostCard } from '@/components/ui/PostCard'
import { TextLink } from '@/components/ui/TextLink'
import type { ArtikelData } from './shared'

/**
 * Het einde van elk proefontwerp: wie het schreef, meer verhalen en de
 * nieuwsbrief. Staat onder het verhaal in plaats van ernaast, zodat je eerst
 * leest en daarna pas wordt gevraagd om verder te klikken.
 */
export function Afsluiting({ data }: { data: ArtikelData }) {
  return (
    <>
      <section className="bg-cream pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden organic-card bg-forest p-8 text-cream md:grid-cols-[180px_1fr_auto] md:gap-12 md:p-12">
            <div aria-hidden className="grain-layer" />
            <div className="relative h-[140px] w-[140px] overflow-hidden rounded-full ring-4 ring-cream/15 md:h-[180px] md:w-[180px]">
              <Image src="/media/daley-jansen.webp" alt="Daley Jansen" fill sizes="180px" className="object-cover" />
            </div>
            <div className="relative">
              <h2 className="t-h3 mb-3 text-cream">Geschreven door Daley</h2>
              <p className="text-[17px] leading-relaxed text-cream/75">
                Fotograaf, marketeer en vormgever. Ik hou van nieuwe bestemmingen ontdekken, lekker eten en het lokale leven vastleggen (het liefst op verre plekken). Mijn lievelingswerelddeel: Azië. In een wereld vol AI wil ik juist laten zien wat echt is.
              </p>
            </div>
            <div className="relative flex flex-col gap-3">
              <Button href="/reisnieuws#nieuwsbrief" variant="cream" size="sm">
                Volg mijn reizen
              </Button>
              <TextLink href="/over" tone="light">
                Lees mijn verhaal
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {data.meer.length > 0 && (
        <section className="relative bg-cream-dark py-20 md:py-28">
          <OrganicEdge position="top" fill="var(--color-cream)" className="h-[30px] md:h-[50px]" />
          <div className="mx-auto max-w-[1400px] px-6 pt-6 lg:px-10">
            <h2 className="t-h2 mb-12 text-forest">Lees verder</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {data.meer.map((p) => (
                <PostCard key={p.href} post={{ title: p.title, href: p.href, image: p.image }} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
