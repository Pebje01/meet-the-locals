import Image from 'next/image'
import { OrganicEdge } from '@/components/OrganicEdge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { nodeText, type LexicalNode } from '@/components/blog/RichText'
import { FotoFiguur, HoofdstukKop, Tekst, type ArtikelData } from './shared'
import { GidsInhoud, KopieerLink, LeesVoortgang } from './Client'
import { Afsluiting } from './Afsluiting'

/**
 * Ontwerp C, reisgids. Voor wie de reis wil nadoen: de feiten zweven over de
 * rand van de foto, links loopt de inhoudsopgave mee, de route staat als
 * lijn met haltes bovenaan en de praktische lijst wordt een afvinklijst.
 * Losse tips krijgen een eigen blok.
 */

function isTipsLijst(nodes: LexicalNode[]) {
  return nodes.length === 1 && nodes[0].type === 'list'
}

function Afvinklijst({ lijst }: { lijst: LexicalNode }) {
  return (
    <div className="relative overflow-hidden organic-card border border-forest/10 bg-cream-dark p-8 md:p-10">
      <ul className="relative space-y-5">
        {(lijst.children ?? []).map((item, i) => (
          <li key={i} className="flex gap-4">
            <span aria-hidden className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-cream stroke-[2.5]">
                <path d="M3 8.5l3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-[17px] leading-relaxed text-forest/85">{nodeText(item)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function OntwerpC({ data }: { data: ArtikelData }) {
  const { post, hero, fotos, intro, secties, leestijd, regio, datum, feiten, route, tip } = data
  // De eerste drie foto's vormen het mozaïek na het eerste hoofdstuk.
  const [f1, f2, f3] = fotos

  return (
    <main className="min-h-screen bg-cream">
      <LeesVoortgang />

      {/* Fotobanner met titel */}
      <section className="relative flex h-[62vh] min-h-[480px] items-end overflow-hidden bg-forest-dark">
        {hero && <Image src={hero.url} alt={hero.alt} fill priority sizes="100vw" className="object-cover object-[center_35%]" />}
        <div aria-hidden className="absolute inset-0 photo-overlay" />
        <div className="relative z-10 w-full pb-36 md:pb-40">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Breadcrumbs
              items={[
                { name: 'Korte verhalen', href: '/blog' },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
              className="mb-6"
            />
            <h1 className="t-h1 max-w-5xl text-cream drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">{post.title}</h1>
          </div>
        </div>
        <OrganicEdge fill="var(--color-cream)" className="h-[36px] md:h-[64px]" />
      </section>

      {/* Feitenkaart over de rand van de foto */}
      <div className="relative z-10 mx-auto -mt-28 max-w-[1400px] px-6 md:-mt-32 lg:px-10">
        <div className="natural-shadow-box organic-card bg-cream p-6 md:p-8">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-6">
            <div>
              <dt className="mb-1 text-[14px] text-text-muted">Geschreven</dt>
              <dd className="text-[16px] font-medium text-forest">{datum}</dd>
            </div>
            <div>
              <dt className="mb-1 text-[14px] text-text-muted">Leestijd</dt>
              <dd className="text-[16px] font-medium text-forest">{leestijd} minuten</dd>
            </div>
            {feiten.slice(0, 4).map((f) => (
              <div key={f.label}>
                <dt className="mb-1 text-[14px] text-text-muted">{f.label}</dt>
                <dd className="text-[16px] font-medium text-forest">{f.waarde}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 xl:gap-16">
          {/* Zijbalk */}
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="sticky top-28 flex flex-col gap-8">
              <GidsInhoud secties={secties.map((s) => ({ id: s.id, titel: s.titel }))} />
              <div className="border-t border-forest/10 pt-6">
                <h2 className="t-card mb-4 text-forest">Bewaar of deel</h2>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(`https://meetthelocals.nl/blog/${post.slug}`)}&description=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-accent px-4 py-2 text-[14px] text-cream transition-colors hover:bg-accent-light"
                  >
                    Bewaar op Pinterest
                  </a>
                  <KopieerLink />
                </div>
              </div>
            </div>
          </aside>

          {/* Verhaal */}
          <article id="artikel-tekst" className="order-1 min-w-0 lg:order-2 lg:col-span-9">
            <p className="t-lead mb-10 text-forest/75 md:text-xl">{post.excerpt}</p>

            {/* Route */}
            {route.length > 1 && (
              <div className="mb-12 organic-card-alt bg-cream-dark p-6 md:p-8">
                <h2 className="t-card mb-6 text-forest">De route{regio ? `, ${regio}` : ''}</h2>
                <ol className="relative grid gap-6 md:flex md:justify-between md:gap-4">
                  <span aria-hidden className="absolute left-[7px] top-2 hidden h-[2px] w-[calc(100%-14px)] border-t-2 border-dashed border-accent/50 md:block" />
                  {route.map((halte, i) => (
                    <li key={halte} className="relative flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                      <span className={`relative z-10 h-4 w-4 flex-shrink-0 rounded-full border-2 border-accent ${i === 0 || i === route.length - 1 ? 'bg-accent' : 'bg-cream-dark'}`} />
                      <span className="text-[15px] text-forest">{halte}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <Tekst nodes={intro} />

            {secties.map((s, i) => (
              <section key={s.id} className="pt-10">
                <HoofdstukKop nummer={i + 1} titel={s.titel} id={s.id} />
                {isTipsLijst(s.nodes) ? <Afvinklijst lijst={s.nodes[0]} /> : <Tekst nodes={s.nodes} />}

                {/* Na de eerste sectie: drie foto's in een mozaïek */}
                {i === 0 && f1 && f2 && f3 && (
                  <div className="my-12 grid grid-cols-2 gap-4 md:grid-cols-3">
                    <FotoFiguur foto={f1} className="col-span-2 md:row-span-2" verhouding="4 / 3" sizes="(max-width: 768px) 100vw, 50vw" bijschrift={false} />
                    <FotoFiguur foto={f2} vorm="organic-img-alt" verhouding="4 / 3" sizes="25vw" bijschrift={false} />
                    <FotoFiguur foto={f3} verhouding="4 / 3" sizes="25vw" bijschrift={false} />
                  </div>
                )}

                {/* Na de tweede sectie: een tip van Daley */}
                {i === 1 && tip && (
                  <aside className="my-10 flex gap-5 border-l-4 border-accent bg-accent/8 py-6 pl-6 pr-6 md:pr-10">
                    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full">
                      <Image src="/media/daley-jansen.webp" alt="Daley Jansen" fill sizes="56px" className="object-cover" />
                    </div>
                    <div>
                      <h3 className="t-card mb-1 text-accent-deep">Tip van Daley</h3>
                      <p className="text-[17px] leading-relaxed text-forest/80">{tip}</p>
                    </div>
                  </aside>
                )}

                {/* Tussen de volgende hoofdstukken telkens één brede foto, niet na het laatste */}
                {i > 0 && i < secties.length - 1 && fotos[2 + i] && (
                  <FotoFiguur
                    foto={fotos[2 + i]}
                    className="my-12"
                    vorm={i % 2 ? 'organic-img-alt' : 'organic-img'}
                    verhouding="16 / 9"
                    sizes="(max-width: 1024px) 100vw, 1000px"
                  />
                )}
              </section>
            ))}
          </article>
        </div>
      </div>

      <Afsluiting data={data} />
    </main>
  )
}
