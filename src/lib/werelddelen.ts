/**
 * Welk land bij welk werelddeel hoort, voor de klikbare kaart op de homepage.
 * Op de landnamen uit public/countries-110m.json, omdat een paar landen daar
 * geen landcode hebben. Het Midden-Oosten valt hier onder Azië, Rusland en
 * Turkije onder Europa, Midden-Amerika en het Caribisch gebied onder
 * Noord-Amerika. Wat niet in een lijst staat is Azië; Antarctica doet niet mee.
 */

export type WerelddeelWaarde = 'europe' | 'asia' | 'africa' | 'north-america' | 'south-america' | 'oceania'

const EUROPA = [
  'Norway', 'France', 'Sweden', 'Belarus', 'Ukraine', 'Poland', 'Austria', 'Hungary', 'Moldova', 'Romania',
  'Lithuania', 'Latvia', 'Estonia', 'Germany', 'Bulgaria', 'Greece', 'Albania', 'Croatia', 'Switzerland',
  'Luxembourg', 'Belgium', 'Netherlands', 'Portugal', 'Spain', 'Ireland', 'Italy', 'Denmark', 'United Kingdom',
  'Iceland', 'Slovenia', 'Finland', 'Slovakia', 'Czechia', 'Bosnia and Herz.', 'Macedonia', 'Serbia',
  'Montenegro', 'Kosovo', 'Cyprus', 'N. Cyprus', 'Russia', 'Turkey',
]

const AFRIKA = [
  'Tanzania', 'W. Sahara', 'Dem. Rep. Congo', 'Somalia', 'Kenya', 'Sudan', 'Chad', 'South Africa', 'Lesotho',
  'Zimbabwe', 'Botswana', 'Namibia', 'Senegal', 'Mali', 'Mauritania', 'Benin', 'Niger', 'Nigeria', 'Cameroon',
  'Togo', 'Ghana', "Côte d'Ivoire", 'Guinea', 'Guinea-Bissau', 'Liberia', 'Sierra Leone', 'Burkina Faso',
  'Central African Rep.', 'Congo', 'Gabon', 'Eq. Guinea', 'Zambia', 'Malawi', 'Mozambique', 'eSwatini', 'Angola',
  'Burundi', 'Madagascar', 'Gambia', 'Tunisia', 'Algeria', 'Eritrea', 'Morocco', 'Egypt', 'Libya', 'Ethiopia',
  'Djibouti', 'Somaliland', 'Uganda', 'Rwanda', 'S. Sudan',
]

const NOORD_AMERIKA = [
  'Canada', 'United States of America', 'Haiti', 'Dominican Rep.', 'Bahamas', 'Greenland', 'Mexico', 'Panama',
  'Costa Rica', 'Nicaragua', 'Honduras', 'El Salvador', 'Guatemala', 'Belize', 'Puerto Rico', 'Jamaica', 'Cuba',
  'Trinidad and Tobago',
]

const ZUID_AMERIKA = [
  'Argentina', 'Chile', 'Falkland Is.', 'Uruguay', 'Brazil', 'Bolivia', 'Peru', 'Colombia', 'Venezuela', 'Guyana',
  'Suriname', 'Ecuador', 'Paraguay',
]

const OCEANIE = ['Fiji', 'Papua New Guinea', 'Vanuatu', 'New Caledonia', 'Solomon Is.', 'New Zealand', 'Australia']

const NIET_OP_DE_KAART = ['Antarctica', 'Fr. S. Antarctic Lands']

const PER_LAND = new Map<string, WerelddeelWaarde>([
  ...EUROPA.map((n) => [n, 'europe'] as const),
  ...AFRIKA.map((n) => [n, 'africa'] as const),
  ...NOORD_AMERIKA.map((n) => [n, 'north-america'] as const),
  ...ZUID_AMERIKA.map((n) => [n, 'south-america'] as const),
  ...OCEANIE.map((n) => [n, 'oceania'] as const),
])

export function werelddeelVanLand(naam: string): WerelddeelWaarde | null {
  if (NIET_OP_DE_KAART.includes(naam)) return null
  return PER_LAND.get(naam) ?? 'asia'
}

/**
 * De werelddelen op de kaart, elk met een eigen tint uit de huisstijl:
 * oranje, terracotta, zand, crème en twee groenen. Geen derde kleur erbij.
 */
export const KAART_WERELDDELEN: { label: string; value: WerelddeelWaarde; kleur: string }[] = [
  { label: 'Europa', value: 'europe', kleur: '#bd6a3a' },
  { label: 'Azië', value: 'asia', kleur: '#e2ab84' },
  { label: 'Afrika', value: 'africa', kleur: '#dcc39a' },
  { label: 'Noord-Amerika', value: 'north-america', kleur: '#a9c4a0' },
  { label: 'Zuid-Amerika', value: 'south-america', kleur: '#f5efe8' },
  { label: 'Oceanië', value: 'oceania', kleur: '#6f9a6c' },
]
