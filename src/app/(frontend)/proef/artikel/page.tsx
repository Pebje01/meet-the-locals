import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { formatDate } from '@/lib/format'
import { imageUrl } from '@/lib/media'
import { publishedPostsWhere } from '@/lib/queries'
import { WERELDDEEL_OPTIONS, labelFor } from '@/lib/taxonomy'
import { knipOp, leestijdVan, toFoto, type ArtikelData, type Foto } from '@/components/proef-artikel/shared'
import { OntwerpA } from '@/components/proef-artikel/OntwerpA'
import { OntwerpB } from '@/components/proef-artikel/OntwerpB'
import { OntwerpC } from '@/components/proef-artikel/OntwerpC'

/**
 * Proefpagina: drie ontwerpen voor de artikelpagina naast elkaar, met het
 * Como-verhaal als inhoud. /proef/artikel?ontwerp=a|b|c
 *
 * Como heeft nog maar één foto, dus de foto's in de tekst komen tijdelijk uit
 * Apulië. De feiten, de route, het citaat en de tip zijn met de hand uit het
 * verhaal gehaald; kiezen we een ontwerp, dan worden dat velden in het CMS.
 * Weghalen zodra er gekozen is.
 */

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Proef artikelpagina', robots: { index: false, follow: false } }

const SLUG = 'babymoon-como-italie'
const OPVULFOTOS = [136, 141, 137, 143, 138, 139, 134, 140, 142, 144]

const ONTWERPEN = {
  a: { naam: 'A  Magazine', uitleg: 'Titel en foto naast elkaar, één brede kolom, foto’s die uit de kolom breken' },
  b: { naam: 'B  Fotoverhaal', uitleg: 'Schermvullende foto’s, elk hoofdstuk opent met een foto' },
  c: { naam: 'C  Reisgids', uitleg: 'Feiten, route en afvinklijst, inhoud loopt links mee' },
} as const
type Sleutel = keyof typeof ONTWERPEN

async function laad(): Promise<ArtikelData | null> {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'posts', where: { slug: { equals: SLUG } }, depth: 2, limit: 1 })
  const post = docs[0]
  if (!post) return null

  const { docs: media } = await payload.find({ collection: 'media', where: { id: { in: OPVULFOTOS } }, limit: 20, depth: 0 })
  const fotos = OPVULFOTOS.map((id) => toFoto(media.find((m) => m.id === id))).filter((f): f is Foto => !!f)

  const { docs: meer } = await payload.find({
    collection: 'posts',
    where: { and: [publishedPostsWhere(), { slug: { not_equals: SLUG } }] },
    sort: '-publishedDate',
    depth: 1,
    limit: 3,
  })

  const { intro, secties } = knipOp(post.content)

  return {
    post,
    hero: toFoto(post.heroImage),
    fotos,
    intro,
    secties,
    leestijd: leestijdVan(post.content),
    regio: labelFor(WERELDDEEL_OPTIONS, post.werelddeel),
    datum: formatDate(post.publishedDate, 'long'),
    feiten: [
      { label: 'Reisduur', waarde: '5 dagen' },
      { label: 'Uitvalsbasis', waarde: 'Como' },
      { label: 'Vliegveld', waarde: 'Milaan Malpensa' },
      { label: 'Beste tijd', waarde: 'Mei of september' },
      { label: 'Op het meer', waarde: 'Veerbootpas' },
    ],
    route: ['Milaan Malpensa', 'Como', 'Brunate', 'Bellagio', 'Varenna'],
    citaat: 'Como, je hebt ons niet teleurgesteld.',
    tip: 'Varenna is rustiger dan Bellagio en net zo mooi. Ideaal als je de drukte wil vermijden.',
    meer: meer.map((p) => ({
      title: p.title,
      href: `/blog/${p.slug}`,
      image: imageUrl(p.heroImage),
      date: formatDate(p.publishedDate),
    })),
  }
}

export default async function ProefArtikel({ searchParams }: { searchParams: Promise<{ ontwerp?: string }> }) {
  const { ontwerp } = await searchParams
  const gekozen: Sleutel = ontwerp === 'b' || ontwerp === 'c' ? ontwerp : 'a'
  const data = await laad()
  if (!data) notFound()

  return (
    <>
      {gekozen === 'a' && <OntwerpA data={data} />}
      {gekozen === 'b' && <OntwerpB data={data} />}
      {gekozen === 'c' && <OntwerpC data={data} />}

      {/* Wisselen tussen de ontwerpen */}
      <nav
        aria-label="Kies een ontwerp"
        className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 gap-1 rounded-full bg-forest-dark/90 p-1.5 text-[14px] text-cream backdrop-blur-md natural-shadow-box"
      >
        {(Object.keys(ONTWERPEN) as Sleutel[]).map((k) => (
          <Link
            key={k}
            href={`/proef/artikel?ontwerp=${k}`}
            title={ONTWERPEN[k].uitleg}
            className={`whitespace-pre rounded-full px-4 py-2 transition-colors ${
              k === gekozen ? 'bg-accent text-cream' : 'text-cream/75 hover:bg-cream/10 hover:text-cream'
            }`}
          >
            {ONTWERPEN[k].naam}
          </Link>
        ))}
      </nav>
    </>
  )
}
