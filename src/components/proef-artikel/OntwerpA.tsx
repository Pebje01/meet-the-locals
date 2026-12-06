import Image from 'next/image'
import { OrganicEdge } from '@/components/OrganicEdge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { TextLink } from '@/components/ui/TextLink'
import { FotoFiguur, Tekst, type ArtikelData } from './shared'
import { LeesVoortgang } from './Client'
import { Afsluiting } from './Afsluiting'

/**
 * Ontwerp A, magazine. Titel en foto naast elkaar zoals de opening van een
 * reismagazine, de feiten in één balk, daarna één brede tekstkolom zonder
 * zijbalk. Foto's breken om de paar alinea's uit de kolom: schermbreed of
 * twee naast elkaar. Eén zin uit het verhaal staat groot als citaat.
 */
export function OntwerpA({ data }: { data: ArtikelData }) {
  const { post, hero, fotos, intro, secties, leestijd, regio, datum, feiten, citaat } = data
  const [f1, f2, f3, f4] = fotos

  return (
    <main className="min-h-screen bg-cream">
      <LeesVoortgang />

      {/* Opening: titel links, staande foto rechts */}
      <section className="relative overflow-hidden bg-forest-dark pb-28 pt-32 text-cream md:pb-36 md:pt-40">
        <div aria-hidden className="grain-layer opacity-60" />
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-7">
            <Breadcrumbs
              items={[
                { name: 'Korte verhalen', href: '/blog' },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
              className="mb-8"
            />
            <h1 className="t-h1 mb-8 text-cream">{post.title}</h1>
            <p className="t-lead mb-10 text-cream/75 md:text-[21px]">{post.excerpt}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-cream/70">
              <span className="flex items-center gap-3">
                <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-cream/25">
                  <Image src="/media/daley-jansen.webp" alt="Daley Jansen" fill sizes="44px" className="object-cover" />
                </span>
                <span className="text-cream">Daley Jansen</span>
              </span>
              <span>{datum}</span>
              <span>{leestijd} minuten lezen</span>
              {regio && <span>{regio}</span>}
            </div>
          </div>

          {hero && (
            <div className="relative lg:col-span-5">
              <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 organic-img bg-accent" />
              <FotoFiguur
                foto={hero}
                className="relative"
                verhouding="4 / 5"
                sizes="(max-width: 1024px) 100vw, 40vw"
                bijschrift={false}
              />
            </div>
          )}
        </div>
        <OrganicEdge fill="var(--color-cream)" className="h-[40px] md:h-[70px]" />
      </section>

      {/* Feitenbalk */}
      <section className="mx-auto max-w-[1400px] px-6 pt-4 lg:px-10">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-forest/15 py-8 md:grid-cols-5">
          {feiten.map((f) => (
            <div key={f.label}>
              <dt className="mb-1 text-[14px] text-text-muted">{f.label}</dt>
              <dd className="t-card text-forest">{f.waarde}</dd>
            </div>
          ))}
        </dl>
      </section>

      <article id="artikel-tekst" className="py-16 md:py-24">
        {/* Intro met initiaal */}
        <div className="mx-auto max-w-[920px] px-6 [&_.prose-mtl>p:first-child]:first-letter:float-left [&_.prose-mtl>p:first-child]:first-letter:mr-3 [&_.prose-mtl>p:first-child]:first-letter:font-[family-name:var(--h-font)] [&_.prose-mtl>p:first-child]:first-letter:text-[84px] [&_.prose-mtl>p:first-child]:first-letter:leading-[0.8] [&_.prose-mtl>p:first-child]:first-letter:text-accent">
          <Tekst nodes={intro} />
        </div>

        {secties.map((s, i) => (
          <div key={s.id}>
            <section className="mx-auto max-w-[920px] px-6 pt-10">
              <h2 id={s.id} className="t-h2 mb-6 scroll-mt-28 text-forest">
                {s.titel}
              </h2>
              <Tekst nodes={s.nodes} />
            </section>

            {/* Na de eerste sectie: schermbrede foto */}
            {i === 0 && f1 && (
              <FotoFiguur foto={f1} className="my-16 md:my-24 [&_figcaption]:mx-auto [&_figcaption]:max-w-[1400px] [&_figcaption]:px-6 lg:[&_figcaption]:px-10" vorm="" verhouding="21 / 9" />
            )}

            {/* Na de tweede sectie: twee foto's naast elkaar */}
            {i === 1 && f2 && f3 && (
              <div className="mx-auto my-16 grid max-w-[1400px] grid-cols-1 gap-6 px-6 md:my-24 md:grid-cols-2 lg:px-10">
                <FotoFiguur foto={f2} verhouding="4 / 5" sizes="(max-width: 768px) 100vw, 50vw" />
                <FotoFiguur foto={f3} vorm="organic-img-alt" verhouding="4 / 5" sizes="(max-width: 768px) 100vw, 50vw" className="md:mt-16" />
              </div>
            )}

            {/* Halverwege: citaat */}
            {i === Math.floor(secties.length / 2) && (
              <blockquote className="mx-auto my-16 max-w-[1200px] px-6 text-center md:my-24">
                <p className="font-[family-name:var(--h-font)] text-[34px] leading-[1.15] text-accent md:text-[52px]">“{citaat}”</p>
              </blockquote>
            )}

            {i === secties.length - 2 && f4 && (
              <FotoFiguur foto={f4} className="mx-auto my-16 max-w-[1400px] px-6 md:my-24 lg:px-10" vorm="organic-img-alt" verhouding="16 / 9" sizes="(max-width: 1400px) 100vw, 1400px" />
            )}
          </div>
        ))}

        <div className="mx-auto mt-14 max-w-[920px] px-6">
          <TextLink href="/blog" direction="left">
            Alle korte verhalen
          </TextLink>
        </div>
      </article>

      <Afsluiting data={data} />
    </main>
  )
}
