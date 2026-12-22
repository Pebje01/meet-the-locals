import Image from 'next/image'
import type { Media, Post } from '@/payload-types'
import { RichText, headingSlug, nodeText, type LexicalNode } from '@/components/blog/RichText'
import { ExifCaption } from '@/components/ui/ExifCaption'

/**
 * Gedeelde stukken voor de drie proefontwerpen van de artikelpagina
 * (/proef/artikel). Tijdelijk: weg zodra er een ontwerp gekozen is.
 */

export type Foto = {
  url: string
  alt: string
  width: number
  height: number
  caption: string
  exif: Media['exif']
}

export type Sectie = { id: string; titel: string; nodes: LexicalNode[] }

export type Feit = { label: string; waarde: string }

export type ArtikelData = {
  post: Post
  hero: Foto | null
  fotos: Foto[]
  intro: LexicalNode[]
  secties: Sectie[]
  leestijd: number
  regio: string
  datum: string
  /** Voor dit proefverhaal met de hand uit de tekst gehaald. Wordt een eigen veld in het CMS als we hiervoor kiezen. */
  feiten: Feit[]
  /** Idem: de haltes uit het verhaal, voor de route in ontwerp C. */
  route: string[]
  /** Idem: één zin uit het verhaal die als citaat groot mag. */
  citaat: string
  /** Idem: een tip uit de lijst, als los tipblok in ontwerp C. */
  tip: string
  meer: { title: string; href: string; image: string; date: string }[]
}

export function toFoto(media: unknown): Foto | null {
  if (!media || typeof media !== 'object') return null
  const m = media as Media
  if (!m.url) return null
  return {
    url: m.url,
    alt: m.alt ?? '',
    width: m.width ?? 1920,
    height: m.height ?? 1280,
    caption: m.caption ?? '',
    exif: m.exif,
  }
}

/** Knipt de Lexical-inhoud op in een intro en secties per h2. */
export function knipOp(content: unknown): { intro: LexicalNode[]; secties: Sectie[] } {
  const children = ((content as { root?: { children?: LexicalNode[] } })?.root?.children ?? []) as LexicalNode[]
  const intro: LexicalNode[] = []
  const secties: Sectie[] = []
  for (const node of children) {
    if (node.type === 'heading' && node.tag === 'h2') {
      const titel = nodeText(node)
      secties.push({ id: headingSlug(titel), titel, nodes: [] })
    } else if (secties.length === 0) {
      intro.push(node)
    } else {
      secties[secties.length - 1].nodes.push(node)
    }
  }
  return { intro, secties }
}

export function leestijdVan(content: unknown): number {
  const tekst = JSON.stringify(content ?? '').match(/"text":"([^"]*)"/g)?.join(' ') ?? ''
  const woorden = tekst.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(woorden / 200))
}

export function Tekst({ nodes }: { nodes: LexicalNode[] }) {
  if (nodes.length === 0) return null
  return (
    <div className="prose-mtl">
      <RichText data={{ root: { type: 'root', children: nodes } }} />
    </div>
  )
}

/**
 * Compacte hoofdstukkop voor de reisgids: een donkergroen vlak met korrel,
 * het nummer in omlijning en de kop ernaast. Zelfde idee als de hoofdstukfoto
 * uit het fotoverhaal, maar kleiner en zonder foto, zodat de foto's in de
 * tekst het beeld blijven. Om en om een andere organische hoek.
 */
export function HoofdstukKop({ nummer, titel, id }: { nummer: number; titel: string; id: string }) {
  const nr = String(nummer).padStart(2, '0')
  return (
    <header
      id={id}
      className={`relative mb-8 scroll-mt-28 overflow-hidden bg-forest ${nummer % 2 ? 'organic-card' : 'organic-card-alt'}`}
    >
      <div aria-hidden className="grain-layer" />
      <div className="relative z-10 flex w-full items-end gap-4 px-6 py-7 md:gap-6 md:px-9 md:py-9">
        <p
          className="font-[family-name:var(--h-font)] text-[48px] leading-[0.85] text-transparent md:text-[72px]"
          style={{ WebkitTextStroke: '1.25px rgba(245,239,232,0.85)' }}
        >
          {nr}
        </p>
        <h2 className="t-h3 max-w-2xl pb-0.5 text-cream md:text-[2.25rem]">{titel}</h2>
      </div>
    </header>
  )
}

/** Foto met EXIF bij hover en het bijschrift eronder in gewone letters. */
export function FotoFiguur({
  foto,
  className = '',
  vorm = 'organic-img',
  sizes = '100vw',
  verhouding,
  bijschrift = true,
}: {
  foto: Foto
  className?: string
  vorm?: string
  sizes?: string
  verhouding?: string
  bijschrift?: boolean
}) {
  return (
    <figure className={className}>
      <div
        className={`group relative overflow-hidden img-zoom ${vorm}`}
        style={{ aspectRatio: verhouding ?? `${foto.width} / ${foto.height}` }}
      >
        <Image src={foto.url} alt={foto.alt} fill sizes={sizes} className="object-cover" />
        <ExifCaption exif={foto.exif} location={foto.caption} />
      </div>
      {bijschrift && foto.caption && <figcaption className="mt-3 text-[14px] text-text-muted">{foto.caption}</figcaption>}
    </figure>
  )
}
