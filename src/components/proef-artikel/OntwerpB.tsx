import Image from 'next/image'
import { OrganicEdge } from '@/components/OrganicEdge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ExifCaption } from '@/components/ui/ExifCaption'
import { FotoFiguur, Tekst, type ArtikelData, type Foto } from './shared'
import { HoofdstukStippen, LeesVoortgang } from './Client'
import { Afsluiting } from './Afsluiting'

/**
 * Ontwerp B, fotoverhaal. De foto's dragen het verhaal: een schermvullende
 * opening, en elk hoofdstuk begint met een brede foto met het nummer en de kop
 * erop. Halverwege een donkere strook met foto's naast elkaar. Rechts lopen
 * genummerde hoofdstukken mee.
 */

function Hoofdstukfoto({ foto, nummer, titel, id }: { foto: Foto | undefined; nummer: number; titel: string; id: string }) {
  const nr = String(nummer).padStart(2, '0')
  if (!foto) {
    return (
      <header id={id} className="mx-auto max-w-[920px] scroll-mt-24 px-6 pt-20">
        <p className="mb-2 font-[family-name:var(--h-font)] text-[64px] leading-none text-accent/30">{nr}</p>
        <h2 className="t-h2 text-forest">{titel}</h2>
      </header>
    )
  }
  return (
    <header id={id} className="group relative mt-20 flex h-[70vh] min-h-[460px] scroll-mt-0 items-end overflow-hidden md:mt-28">
      <Image src={foto.url} alt={foto.alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 photo-overlay" />
      <ExifCaption exif={foto.exif} location={foto.caption} />
      <OrganicEdge position="top" fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-14 md:pb-20 lg:px-10">
        <p
          className="mb-2 font-[family-name:var(--h-font)] text-[90px] leading-none text-transparent md:text-[140px]"
          style={{ WebkitTextStroke: '1.5px rgba(245,239,232,0.85)' }}
        >
          {nr}
        </p>
        <h2 className="t-h1 max-w-4xl text-cream">{titel}</h2>
      </div>
      <OrganicEdge fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
    </header>
  )
}

export function OntwerpB({ data }: { data: ArtikelData }) {
  const { post, hero, fotos, intro, secties, leestijd, regio, datum, citaat } = data
  // Eerst één foto per hoofdstuk, daarna drie voor de strook en één voor het slot.
  const strook = fotos.slice(secties.length, secties.length + 3)
  const slot = fotos[secties.length + 3]

  return (
    <main className="min-h-screen bg-cream">
      <LeesVoortgang />
      <HoofdstukStippen hoofdstukken={secties.map((s) => ({ id: s.id, titel: s.titel }))} />

      {/* Schermvullende opening */}
      <section className="group relative flex h-[100svh] min-h-[620px] items-center justify-center overflow-hidden bg-forest-dark text-center">
        {hero && <Image src={hero.url} alt={hero.alt} fill priority sizes="100vw" className="object-cover" />}
        <div aria-hidden className="absolute inset-0 bg-forest-dark/45" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-6">
          <Breadcrumbs
            items={[
              { name: 'Korte verhalen', href: '/blog' },
              { name: post.title, href: `/blog/${post.slug}` },
            ]}
            align="center"
            className="mb-8"
          />
          <h1 className="t-h1-xl mb-8 text-cream drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)]">{post.title}</h1>
          <p className="text-[17px] text-cream/80">
            {[regio, datum, `${leestijd} minuten lezen`].filter(Boolean).join('  |  ')}
          </p>
        </div>
        <a
          href="#begin"
          className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[14px] text-cream/75 transition-colors hover:text-cream"
        >
          Lees het verhaal
          <span aria-hidden className="block h-10 w-px animate-pulse bg-cream/60" />
        </a>
        <OrganicEdge fill="var(--color-cream)" className="h-[40px] md:h-[70px]" />
      </section>

      <article id="artikel-tekst">
        {/* Intro groot en breed */}
        <div id="begin" className="mx-auto max-w-[920px] scroll-mt-24 px-6 pt-20 md:pt-28">
          <p className="mb-12 text-[24px] font-light leading-[1.45] text-forest md:text-[30px]">{post.excerpt}</p>
        </div>
        <div className="mx-auto max-w-[920px] px-6">
          <Tekst nodes={intro} />
        </div>

        {secties.map((s, i) => (
          <div key={s.id}>
            <Hoofdstukfoto foto={fotos[i]} nummer={i + 1} titel={s.titel} id={s.id} />
            <section className="mx-auto max-w-[920px] px-6 pt-12 md:pt-16">
              <Tekst nodes={s.nodes} />
            </section>

            {/* Halverwege: donkere strook met foto's naast elkaar */}
            {i === 1 && strook.length > 0 && (
              <section className="relative mt-20 overflow-hidden bg-forest-dark py-24 noise-overlay md:mt-28 md:py-32">
                <OrganicEdge position="top" fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
                <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {strook.map((f, j) => (
                      <FotoFiguur
                        key={f.url}
                        foto={f}
                        vorm={j % 2 ? 'organic-img-alt' : 'organic-img'}
                        verhouding="3 / 4"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={`[&_figcaption]:text-cream/60 ${j === 1 ? 'md:mt-14' : ''}`}
                      />
                    ))}
                  </div>
                </div>
                <OrganicEdge fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
              </section>
            )}
          </div>
        ))}

        {/* Slot: het citaat op de laatste foto */}
        <section className="group relative mt-24 flex min-h-[70vh] items-center overflow-hidden bg-forest-dark md:mt-32">
          {slot && <Image src={slot.url} alt={slot.alt} fill sizes="100vw" className="object-cover" />}
          <div aria-hidden className="absolute inset-0 bg-forest-dark/55" />
          <OrganicEdge position="top" fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
          <blockquote className="relative z-10 mx-auto max-w-[1200px] px-6 text-center">
            <p className="font-[family-name:var(--h-font)] text-[38px] leading-[1.15] text-cream md:text-[60px]">“{citaat}”</p>
          </blockquote>
          <OrganicEdge fill="var(--color-cream)" className="h-[30px] md:h-[56px]" />
        </section>
      </article>

      <div className="pt-20">
        <Afsluiting data={data} />
      </div>
    </main>
  )
}
