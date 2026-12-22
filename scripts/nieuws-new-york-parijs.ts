/**
 * Zet het reisnieuwsbericht over de Global Tourism City Attractiveness Index 2026 klaar.
 *
 *   set -a; . ./.env; set +a; npx tsx scripts/nieuws-new-york-parijs.ts [--dry]
 *
 * Bron: Euronews, 3 augustus 2026. Alle cijfers en posities in de tekst komen
 * uit dat artikel. Bestaat het bericht al, dan wordt het bijgewerkt.
 */

import { getPayload } from 'payload'
import config from '../src/payload.config'
import type { News } from '../src/payload-types'

const dry = process.argv.includes('--dry')

const SLUG = 'new-york-en-parijs-aantrekkelijkste-steden-ter-wereld'
const TITEL = 'New York en Parijs zijn de aantrekkelijkste steden ter wereld'
const SAMENVATTING =
  'Een nieuwe wereldranglijst zet New York op één en Parijs op twee. Niet op basis van bezoekersaantallen, maar op basis van wat reizigers in 14 talen over 200 bestemmingen delen. En dan blijkt bekend zijn iets anders dan geliefd zijn.'
const HERO = 'newyork-taxi.webp'
const BRON_URL = 'https://www.euronews.com/2026/08/03/revealed-new-york-and-paris-top-global-tourism-city-attractiveness-index'

const t = (text: string, format = 0) => ({ type: 'text', version: 1, text, format, detail: 0, mode: 'normal', style: '' })
const blok = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }
const para = (...children: unknown[]) => ({ type: 'paragraph', ...blok, children: children.map((c) => (typeof c === 'string' ? t(c) : c)) })
const kop = (text: string) => ({ type: 'heading', tag: 'h2', ...blok, children: [t(text)] })
const lijst = (items: string[]) => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  ...blok,
  children: items.map((item, i) => ({ type: 'listitem', value: i + 1, ...blok, children: [t(item)] })),
})
const link = (text: string, url: string) => ({
  type: 'link',
  ...blok,
  fields: { url, newTab: true, linkType: 'custom' },
  children: [t(text)],
})
const foto = (id: number) => ({ type: 'upload', version: 3, format: '', relationTo: 'media', value: id, fields: null })

function maakContent(fotoIds: { eiffel: number; brasserie: number; vessel: number }) {
  const children = [
    para(
      'In augustus verscheen de Global Tourism City Attractiveness Index 2026, een wereldranglijst van de aantrekkelijkste steden voor reizigers. New York staat bovenaan, Parijs is tweede. Op zich weinig verrassend. Wat ik wel interessant vind, is hoe ze tot die lijst zijn gekomen.',
    ),

    kop('Geen bezoekersaantallen, maar gesprekken'),
    para(
      'De index komt van Yanolja Research, samen met Purdue University en Kyung Hee University. Ze kijken bewust niet naar de gebruikelijke cijfers zoals bezoekersaantallen of hotelbezetting. In plaats daarvan analyseren ze wat mensen op social media over 200 bestemmingen zeggen, in 14 talen.',
    ),
    para(
      'Daarvoor gebruiken ze 419 reiswoorden en zinnen, van mountain en hotel tot street food en art gallery. Die zijn verdeeld over thema’s als het straatbeeld en de natuur, cultuur en geschiedenis, beleving en gastvrijheid. Elke stad krijgt zo twee scores:',
    ),
    lijst([
      'Bekendheid: hoe snel een stad je te binnen schiet en hoe herkenbaar hij is.',
      'Aantrekkingskracht: hoe fijn en memorabel mensen een stad vinden, en of ze hem aanraden.',
    ]),

    kop('De top 10'),
    lijst([
      '1. New York, Verenigde Staten',
      '2. Parijs, Frankrijk',
      '3. Osaka, Japan',
      '4. Kyoto, Japan',
      '5. Seoul, Zuid-Korea',
      '6. Londen, Verenigd Koninkrijk',
      '7. Rome, Italië',
      '8. Bangkok, Thailand',
      '9. Okinawa, Japan',
      '10. Chicago, Verenigde Staten',
    ]),
    para(
      'Japan staat er drie keer in. Uit Europa halen alleen Parijs, Londen en Rome de top 10, Amsterdam staat er niet tussen. En de Verenigde Staten doen het opvallend goed: in de top 50 staan 16 Amerikaanse steden.',
    ),
    foto(fotoIds.vessel),

    kop('Bekend is iets anders dan geliefd'),
    para(
      'Het wordt pas echt interessant als je de twee scores los van elkaar bekijkt. Op bekendheid wint het rijtje dat je verwacht: New York, Parijs, Londen, Rome en Bangkok, met verderop Washington DC en Los Angeles. Steden die iedereen kent, ook als je er nooit bent geweest.',
    ),
    para(
      'Op aantrekkingskracht schuift alles op. Osaka staat dan op één, Kyoto op twee en New York zakt naar drie. Parijs komt op vijf uit, en Dubai komt op tien de lijst binnen. Van de steden in die ranglijst ligt 60 procent in Azië.',
    ),
    para(
      'De onderzoekers trekken daar zelf een duidelijke conclusie uit: een beroemd gebouw of goede infrastructuur is niet meer genoeg. Wat een stad aantrekkelijk maakt, zijn ervaringen die mensen willen delen en die goed voelen. Volgens Shawn Jang, directeur van Yanolja Research en verbonden aan Purdue, winnen de steden die hun bekendheid weten om te zetten in een bezoek dat mensen echt raakt. New York lukt dat allebei, en daarom staat die stad bovenaan.',
    ),

    kop('Wat ik ermee doe'),
    para(
      'Ik heb New York en Parijs allebei voor mijn lens gehad, en op mijn eigen foto’s zie je precies dat verschil. Natuurlijk staat de Eiffeltoren erop. Maar er staat ook een brasserie in het 11e arrondissement tussen, met mensen op het terras die daar gewoon hun middag doorbrengen.',
    ),
    foto(fotoIds.eiffel),
    foto(fotoIds.brasserie),
    para(
      'Dat is ook waar Meet the Locals over gaat. Niet alleen de plekken die iedereen kent, maar de straten, de mensen en de kleine momenten eromheen. Fijn om te zien dat zo’n wereldranglijst daar nu ook op uitkomt.',
    ),
    para(
      'Wel een kanttekening: de index meet wat er online over een stad gezegd wordt, niet hoeveel mensen er echt naartoe gaan of hoe druk het er is. Een stad die veel en positief gedeeld wordt, scoort dus goed. Goed om in je achterhoofd te houden als je de lijst gebruikt om je volgende reis te kiezen.',
    ),
    para(t('Bron: ', 2), link('Euronews, 3 augustus 2026', BRON_URL)),
  ]

  return { root: { type: 'root', ...blok, children } } as News['content']
}

const payload = await getPayload({ config })

async function mediaId(filename: string): Promise<number> {
  const { docs } = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1, depth: 0 })
  if (!docs[0]) throw new Error(`Media niet gevonden: ${filename}`)
  return docs[0].id as number
}

const data = {
  title: TITEL,
  slug: SLUG,
  status: 'published' as const,
  publishedDate: new Date('2026-12-03T09:00:00+01:00').toISOString(),
  heroImage: await mediaId(HERO),
  excerpt: SAMENVATTING,
  category: 'branchenieuws' as const,
  content: maakContent({
    eiffel: await mediaId('parijs-eiffeltoren.webp'),
    brasserie: await mediaId('parijs-brasserie.webp'),
    vessel: await mediaId('newyork-vessel.webp'),
  }),
}

if (dry) {
  console.log(JSON.stringify(data, null, 2))
  process.exit(0)
}

const { docs: bestaand } = await payload.find({ collection: 'news', where: { slug: { equals: SLUG } }, limit: 1, depth: 0 })
const doc = bestaand[0]
  ? await payload.update({ collection: 'news', id: bestaand[0].id, data, draft: false })
  : await payload.create({ collection: 'news', data, draft: false })

console.log(`${bestaand[0] ? 'Bijgewerkt' : 'Aangemaakt'}: news #${doc.id} /reisnieuws/${doc.slug}`)
process.exit(0)
