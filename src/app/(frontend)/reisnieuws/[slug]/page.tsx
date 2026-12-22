import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { News } from '@/payload-types'
import { ArticleJsonLd } from '@/components/JsonLd'
import { OrganicEdge } from '@/components/OrganicEdge'
import { RichText } from '@/components/blog/RichText'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { formatDate } from '@/lib/format'
import { imageUrl } from '@/lib/media'
import { NEWS_CATEGORY_OPTIONS, labelFor } from '@/lib/taxonomy'

export const dynamic = 'force-dynamic'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://meetthelocals.nl'

type Props = { params: Promise<{ slug: string }> }

function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`
}

/** Bij een databasefout een 404 in plaats van een 500, net als op de overzichtspagina. */
async function getNewsItem(slug: string): Promise<News | null> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'news',
      where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
      depth: 1,
      limit: 1,
    })
    return docs[0] ?? null
  } catch (error) {
    console.error('Reisnieuwsbericht kon niet geladen worden:', error)
    return null
  }
}

/* ─── Metadata ───────────────────────────────────────────── */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = await getNewsItem(slug)
  if (!item) return { title: 'Bericht niet gevonden' }

  const title = `${item.title} | Meet the Locals`
  const description = item.excerpt
  const image = imageUrl(item.heroImage)
  const url = `${SITE_URL}/reisnieuws/${slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      publishedTime: item.publishedDate,
      modifiedTime: item.updatedAt,
      authors: ['Daley Jansen'],
      siteName: 'Meet the Locals',
      ...(image && { images: [{ url: absoluteUrl(image), alt: item.title }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image && { images: [absoluteUrl(image)] }),
    },
  }
}

/* ─── Pagina ─────────────────────────────────────────────── */
export default async function NewsItemPage({ params }: Props) {
  const { slug } = await params
  const item = await getNewsItem(slug)
  if (!item) notFound()

  const hero = imageUrl(item.heroImage)
  const category = labelFor(NEWS_CATEGORY_OPTIONS, item.category)

  const payload = await getPayload({ config })
  const { docs: more } = await payload.find({
    collection: 'news',
    where: { and: [{ status: { equals: 'published' } }, { slug: { not_equals: item.slug } }] },
    sort: '-publishedDate',
    depth: 1,
    limit: 3,
  })

  return (
    <main className="min-h-screen bg-cream">
      <ArticleJsonLd
        title={item.title}
        description={item.excerpt}
        slug={item.slug}
        image={hero}
        datePublished={item.publishedDate}
        dateModified={item.updatedAt}
        basePath="/reisnieuws"
        {...(category ? { category } : {})}
      />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative flex h-[75vh] min-h-[520px] items-end overflow-hidden bg-forest-dark">
        {hero ? (
          <Image src={hero} alt={item.title} fill priority className="object-cover object-center" sizes="100vw" />
        ) : (
          <div className="absolute inset-0 bg-forest" />
        )}
        <div aria-hidden className="absolute inset-0 photo-overlay" />

        <div className="relative z-10 w-full pb-16 md:pb-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Breadcrumbs
              items={[
                { name: 'Reisnieuws', href: '/reisnieuws' },
                { name: item.title, href: `/reisnieuws/${item.slug}` },
              ]}
              className="mb-6"
            />
            <p className="mb-4 flex flex-wrap items-center gap-3 text-[15px] text-white/70">
              {category && <span className="font-medium text-cream">{category}</span>}
              {category && <span aria-hidden className="text-white/30">·</span>}
              <time dateTime={item.publishedDate}>{formatDate(item.publishedDate, 'long')}</time>
            </p>
            <h1 className="t-h1 max-w-5xl text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">{item.title}</h1>
          </div>
        </div>

        <OrganicEdge fill="var(--color-cream)" className="h-[36px] md:h-[64px]" />
      </section>

      {/* ── CONTENT + SIDEBAR ────────────────────────────── */}
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:py-16 lg:px-10">
        <div className="flex flex-col gap-12 lg:flex-row xl:gap-20">
          <article className="min-w-0 flex-1">
            <p className="t-lead mb-10 border-b border-forest/10 pb-10 font-light text-forest/70 md:text-xl">
              {item.excerpt}
            </p>

            <div className="prose-mtl">
              <RichText data={item.content} />
            </div>

            <div className="mt-12 border-t border-forest/10 pt-8">
              <TextLink href="/reisnieuws" direction="left">Terug naar Reisnieuws</TextLink>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="flex-shrink-0 lg:w-[300px] xl:w-[320px]">
            <div className="sticky top-24 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-deep p-7">
                <div aria-hidden className="grain-layer" />
                <div className="relative z-10">
                  <h2 className="t-card mb-3 text-cream">Reisnieuws in je inbox</h2>
                  <p className="mb-5 text-[15px] leading-relaxed text-cream/80">
                    Eén keer per maand wat er op mijn radar staat, plus een lokale ondernemer in de spotlight.
                  </p>
                  <Button href="/reisnieuws#nieuwsbrief" variant="cream" size="sm" className="w-full">
                    Schrijf je in
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── MEER REISNIEUWS ──────────────────────────────── */}
      {more.length > 0 && (
        <section className="border-t border-forest/10 bg-cream-dark/40 py-16 md:py-20">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <h2 className="t-h3 mb-10 text-forest">Meer reisnieuws</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {more.map((m) => (
                <Link key={m.id} href={`/reisnieuws/${m.slug}`} className="group block">
                  <p className="mb-2 text-[14px] text-text-muted">{formatDate(m.publishedDate)}</p>
                  <h3 className="t-card text-forest transition-colors group-hover:text-accent">{m.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
