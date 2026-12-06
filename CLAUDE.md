# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Dev server op http://localhost:3007
pnpm build        # Production build
pnpm lint         # ESLint
pnpm payload      # Payload CLI (migraties, type-generatie)
pnpm generate:types       # Regenereer src/payload-types.ts na schema-wijziging
pnpm generate:importmap   # Regenereer Payload importmap
```

Database vereist: PostgreSQL op `localhost:5432/meetthelocals` (zie `.env`).

## Architectuur

Dit project combineert **Next.js 15 App Router** en **Payload CMS 3.x** in één proces. Payload draait als Next.js plugin — er is geen aparte CMS-server.

```
src/app/
  (frontend)/     — Publieke website (Server Components standaard)
  (payload)/      — Payload admin UI + REST/GraphQL API routes
src/collections/  — Payload data schemas (Posts, Destinations, PhotographyPosts, etc.)
src/globals/      — Payload singletons: SiteSettings, Navigation
src/components/   — React componenten (layout/, animaties, utilities)
src/payload.config.ts — Centrale Payload configuratie
src/payload-types.ts  — Gegenereerde TypeScript types (niet handmatig aanpassen)
migrations/       — WordPress naar Payload migratiescripts
```

### Data ophalen

Payload exposeert een lokale API via `import { getPayload } from 'payload'`. Gebruik dit in Server Components:

```ts
import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })
const posts = await payload.find({ collection: 'posts', where: { status: { equals: 'published' } } })
```

Gebruik **nooit** de REST API (`/api/...`) vanuit server-side code. Die is voor externe clients.

### Collections en hun relaties

- **Posts** — reisblog artikelen. Hebben relaties naar `destinations`, `categories`, `tags`, en optioneel `mapPoints` (lat/lng array).
- **Destinations** — bestemmingspagina's met `region` enum, `coordinates` en `practicalInfo` groep.
- **PhotographyPosts** — foto-essays, los van reisblog.
- **PhotoGalleries** — galerijen gekoppeld aan bestemmingen of fotografie-posts.
- **Media** — centrale mediabibliotheek; alle uploads gaan hier door (Sharp voor resizing).
- `status` veld op Posts: `draft | published | scheduled`. Filter altijd op `published` in frontend queries.
- Alle collecties ondersteunen drafts via Payload versioning.

### Globals

- **SiteSettings** — sitewide instellingen (naam, social links, etc.)
- **Navigation** — header/footer navigatiestructuur

## Performance — bekende zware plekken

De site heeft scroll-lag door deze componenten. Pas ze voorzichtig aan:

- **`PageHero`** (`src/components/PageHero.tsx`): foto met blur-placeholder uit `src/lib/heroImages.ts` en een `OrganicEdge` in de kleur van de sectie eronder (`next` prop). Op elke subpagina actief.
- **Homepage** (`src/app/(frontend)/page.tsx`): servercomponent. Alleen `HeroSlideshow`, `DestinationSlider` en `ContinentMap` in `src/components/home/` draaien in de browser. Houd dat zo.
- **Noise/speckle overlays** in globals.css (`.noise-overlay`, `.speckle-overlay`) gebruiken inline SVG `fractalNoise` filters — vermijd op grote secties.
- **Lenis** (`SmoothScroll.tsx`): `touchMultiplier: 2` verdubbelt scroll-snelheid op touch. Verlagen naar `1` als animaties op mobiel achterliggen.

## Conventies

- Code en variabelen: **Engels**
- Content en UI-tekst: **Nederlands**
- Geen em-dashes (`—`) in UI-tekst of copy. Gebruik komma, dubbele punt of pipe.
- Fonts en kleuren: zie "Huisstijl" hieronder. De tokens staan in het `@theme` blok van `globals.css`.
- Tailwind 4: gebruik `@theme` in `globals.css` voor design tokens. Geen `tailwind.config.js`.
- Afbeeldingen altijd via Next.js `<Image>` met `sizes` prop. Hero-afbeeldingen krijgen `priority`.

## Huisstijl

Lees dit voordat je een sectie ontwerpt of aanpast. De waarden zelf staan in `src/app/globals.css`; dit stuk legt uit hoe je ze gebruikt.

### In één zin
Twee merkkleuren, bosgroen en oranje, op een crème ondergrond. Organische vormen, korrel en golvende sectieranden. De foto's van Daley spelen de hoofdrol, de vormgeving eromheen blijft rustig.

### Kleur
De huisstijl draait om twee kleuren: **oranje en groen** (Daley, 1 december 2026). Alles wat je bouwt moet met die twee plus crème te maken zijn.

| Token | Hex | Waarvoor |
|---|---|---|
| `forest` | `#2a4a2a` | Bosgroen. Koppen, donkere secties, tweede knop, kaders |
| `forest-dark` | `#0f1d0f` | Voet, basis van schaduwen en van het verloop over foto's |
| `forest-deep` | `#0f2a14` | Eindpunt van donkere verlopen |
| `accent` | `#bd6a3a` | Roestoranje. Hoofdknop, accentwoord in een kop, iconen, de marquee, de nieuwsbriefkaart |
| `accent-light` | `#c47040` | Hover van de oranje knop |
| `accent-deep` | `#8a3f1e` | Tekst op crème in een oranje vlak, eindpunt van het oranje verloop |
| `cream` | `#F5EFE8` | Standaard achtergrond, lichte tekst op groen en oranje |
| `cream-dark` | `#ebe7dd` | Tweede lichte achtergrond, om secties af te wisselen |
| `text-dark` / `text-muted` | `#1a1a1a` / `#6b6b6b` | Lopende tekst en bijschriften op licht |
| `link-hover` | `#5F9261` | Alleen de hoverkleur van tekstlinks en de groene knop |
| `radar` | `#5aab6a` | Alleen op /reisnieuws en het radarformulier |

Regels:
- Een vlak is crème, bosgroen of oranje. Wissel secties af tussen `cream`, `cream-dark` en `forest`. Oranje is voor accenten en losse vlakken zoals de marquee en de nieuwsbriefkaart, niet voor hele secties achter elkaar.
- **Geen pastelkaartjes, geen pasteltinten als vlakkleur.** Daley vindt ze niet bij de huisstijl passen (1 december 2026, eerst over de sectie "Wat je hier vindt" met kaartjes in mint, lichtgeel en roze, daarna in het algemeen: "ik vind die pastelkaartjes juist niet zo goed passen"). Gebruik de tokens `mint`, `sand-pale`, `water-muted` en `accent-muted` en de bouwsteen `TintedCard` dus nergens meer voor een kaart of vlak. Kom je ze nog tegen (op 1 december 2026 nog op de homepage en in de highlightkaartjes van `bestemmingen/[slug]`), vervang ze dan door bosgroen, oranje of crème.
- Geen derde kleur erbij, geen blauw, geel of roze. Kleur in een sectie komt verder uit de foto's.
- Tekst op groen of oranje is crème, met `cream/70` voor de tweede regel. Tekst op crème is bosgroen voor koppen en `text-muted` voor lopende tekst.
- Eén woord in een kop mag oranje: `Meer dan een <span className="text-accent">reisblog</span>`.

### Lettertypen
| Letter | Bron | Waarvoor |
|---|---|---|
| Poleno | Typekit, kit `pio7rwo` | `h1`, navigatie, `h5` en `h6`. Altijd hoofdletters, gewicht 300. Variabele `--font-display` |
| Oslla | Lokaal, `public/fonts/Oslla.woff2` | `h2`, `h3`, `h4`, knoppen en pillen. Met een lijn van 0,3 px eromheen voor wat meer gewicht. Variabelen `--h-font`, `--ft-ui`, `--font-editorial` |
| Athletics | Typekit, zelfde kit | Lopende tekst, 18 px. Variabele `--font-sans` |

De koppen krijgen hun letter en kleur uit de basislaag van `globals.css`. Zet dus geen `font-*` op een kop, kies alleen een maat uit de schaal (zie "Bouwstenen en typografie").

### Vorm
- Geen strakke rechthoeken. Kaarten en foto's krijgen `organic-card` of `organic-img`, met de `-alt` variant om en om zodat een rij niet uit identieke blokken bestaat. Knoppen `organic-btn`, labels `pill`.
- Losse vlekken achter inhoud via `blob-1`, `blob-2`, `blob-3`.
- Secties lopen in elkaar over met de golf van `OrganicEdge`, nooit met een rechte lijn of een kader.
- Schaduw alleen via `natural-shadow` en `natural-shadow-box`, in donker bosgroen in plaats van grijs.

### Textuur
Korrel hoort erbij op gekleurde vlakken: `grain-layer` in een kaart of sectie, `noise-overlay` op een hele sectie. Op crème mag het, op groen en oranje is het de standaard. Een egaal gekleurd vlak zonder korrel oogt te digitaal voor deze site.

### Fotografie
- Waar het kan, laat een foto het werk doen in plaats van een icoon of een gekleurd vlak. Dit is de site van een fotograaf.
- Tekst op een foto staat altijd op `photo-overlay` of `photo-overlay-side`.
- Een ingelijste foto krijgt het verschoven kader in bosgroen (zie `FramedPhoto` op de homepage).

### Beweging
Rustig en vloeiend: Lenis voor het scrollen, `card-lift` en `img-zoom` op hover, Ken Burns in de hero. Overgangen gebruiken `cubic-bezier(0.19, 1, 0.22, 1)`. Geen stuiterende of knipperende effecten.

### Opmaak van een pagina
- Inhoud in `mx-auto max-w-[1400px] px-6 lg:px-10`, secties `py-24 md:py-32`.
- Tekstvlakken breed houden, geen smalle kolommen van 500 tot 600 px.
- Geen nieuwe eyebrows (de kleine bovenkop in hoofdletters boven een titel). Dat is Daleys algemene regel sinds 27 november 2026. De bouwsteen `Eyebrow` en de maat `t-eyebrow` staan nog op bestaande pagina's; voeg ze niet toe aan nieuw werk.

### Logo
Eén bestand, `/media/logo.webp`, ingekleurd met een filterklasse: `logo-forest` op licht, `brightness-0 invert` op foto's en donker, `logo-light-green` in het open menu, `logo-rust` voor oranje op wit.

### Toon
Nederlands, in de ik-vorm, persoonlijk en nuchter. Daley vertelt als fotograaf wat ze zelf zag ("vanuit mijn lens", "niet alleen wat mooi is, maar wat echt is"). Geen reisbureautaal, geen em-dashes.

## Bouwstenen en typografie

Pagina's gebruiken de gedeelde bouwstenen in `src/components/ui/` in plaats van eigen opmaak: `Button` (varianten `accent`, `forest`, `glass`, `cream`, `outline`), `TextLink`, `Eyebrow`, `SectionHeader`, `PhotoCard` (tekst op foto), `PostCard` (tekst onder foto), `TintedCard`, `EmptyState` en `ExifCaption`.

- Tekstmaten alleen via de schaal in `globals.css`: `t-h1`, `t-h1-xl`, `t-h2`, `t-h3`, `t-card`, `t-eyebrow`, `t-meta`, `t-lead`, `t-body`. Geen inline `fontSize`, geen `!` op koppen.
- Tekst op foto altijd op `photo-overlay` of `photo-overlay-side`.
- Korrel via `<div className="grain-layer" />`, labels en filters via `pill`, formuliervelden via `field` en `field-label`.
- Sectieovergangen via `OrganicEdge` in de kleur van de aangrenzende sectie. Op een sectie met `noise-overlay` de golven in een `absolute inset-0 z-10` laag zetten, anders valt de korrel eroverheen.
- Kleuren alleen via tokens (`cream`, `forest`, `forest-deep`, `accent`, `accent-deep`, `radar`, `mint`, `sand-pale`), geen losse hexwaarden.

## Fotosliders: EXIF op hover

In **alle fotosliders** op de site geldt: toon EXIF-metadata bij hover over een foto. Verplicht in elke slider-component die je aanmaakt of aanpast.

Wat tonen (als de data beschikbaar is in de Media-collectie of als prop):
- Camera (Make + Model)
- Lens
- Sluitertijd, diafragma (f/), ISO
- Brandpuntsafstand
- Locatie (GPS of tekstuele naam)

Implementatie: een absoluut gepositioneerde overlay (`[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity`, zodat hij op touch altijd zichtbaar is) onderaan of rechtsboven de foto. Gebruik `text-[11px]` of kleiner, lichte achtergrond (`bg-black/50 backdrop-blur-sm`) of donkere glasmorfiek stijl passend bij de context. De overlay mag subtiel zijn maar moet leesbaar zijn op zowel lichte als donkere foto's.

## CSS utilities

### Schaduwen
Gebruik **nooit** standaard Tailwind `shadow-sm` / `shadow-md` (grauwe rgba(0,0,0,...) schaduwen). Gebruik altijd de huisstijl-schaduwklassen die zijn gedefinieerd in `globals.css`:

| Klasse | Wanneer gebruiken |
|---|---|
| `.natural-shadow` | Losse elementen zonder `overflow: hidden`. Gebruikt `::after` pseudo-element met `mix-blend-mode: multiply` en blur. |
| `.natural-shadow-box` | Kaartjes en elementen met `overflow: hidden`. Directe `box-shadow` in huisstijlkleur. |

De schaduwkleur is `rgba(15, 29, 15, ...)` (donker bosgroen), afgeleid van `--color-forest-dark`. Dit geeft een warme, natuurlijke schaduw die past bij elke achtergrondkleur op de site.

```css
/* Beiden gedefinieerd in globals.css, rond regel 278 */
.natural-shadow      { /* ::after blur ellips */ }
.natural-shadow-box  { /* directe box-shadow */ }
```

### Noise texture
Noise via grain texture (`/textures/grain.webp`) werkt het best met `mix-blend-mode: overlay` en `opacity: 0.6–0.85`. Gebruik **niet** de combinatie van `filter: grayscale/brightness` met `mix-blend-mode` op hetzelfde element: dat breekt de rendering.

De `.noise-overlay` CSS klasse gebruikt `::before` met `top: -80px` — dit wordt afgeknipt door `overflow: hidden` containers. Gebruik in dat geval een inline `<div>` met dezelfde stijl als directe child.

## Media importeren (foto's en video's toevoegen aan sliders/pagina's)

**Standaard workflow** wanneer Daley vraagt om foto's of video's toe te voegen aan de website, slider of bestemming:

1. **Zoek bestanden** in `~/Developer/` (root of submap die Daley noemt). Controleer ook `~/Downloads/` als ze er niet staan.
2. **Converteer naar WebP** (foto's) of **AVI/WebM** (video's):
   - Foto: `cwebp -resize 1920 0 -q 78 input.jpg -o public/media/naam.webp`
   - Te groot voor cwebp (> 30MP panorama): Python PIL resize eerst naar 1920px breed, dan cwebp
   - Genereer ook maatversies: 400x300 (thumbnail), 800px breed (medium), 1200px breed (large)
   - Naamgeving variants: `naam-400x300.webp`, `naam-800x532.webp`, `naam-1200x799.webp`
3. **Verplaats origineel** naar `public/media/` (JPG/PNG worden genegeerd door git via `.gitignore`)
4. **Upload naar S3**: alle webp-bestanden (origineel + variants) via AWS CLI of script naar `meetthelocals-media` bucket op `fsn1.your-objectstorage.com`
5. **EXIF extracten** uit het origineel (PIL of exiftool): camera, lens, diafragma, sluitertijd, ISO, brandpuntsafstand, datum
6. **Media-record aanmaken** in BEIDE databases (lokaal + productie via SSH/docker exec):
   - Gebruik volgende beschikbare ID (check `SELECT max(id) FROM media`)
   - Sla alle size-variant gegevens op (breedte, hoogte, bestandsgrootte, bestandsnaam)
   - Vul EXIF-velden in, voeg caption toe als locatienaam
   - Update de sequence: `SELECT setval(pg_get_serial_sequence('media', 'id'), <nieuw_max>)`
7. **Toevoegen aan gallery/slider**: `INSERT INTO destinations_gallery` of de relevante koppeltabel, met `_parent_id` van de bestemming en oplopende `_order`
8. **Verificeer live**: curl de productiepagina en check of de S3-URL's en het juiste aantal dots/items aanwezig zijn

**Productie DB** bereiken via:
```bash
ssh root@178.104.41.26 "docker cp script.cjs <container_id>:/app/script.cjs && docker exec -w /app <container_id> node script.cjs"
```
Container ID vinden: `ssh root@178.104.41.26 "docker ps"` — zoek op PAYLOAD_SECRET in env.

**Let op**: gebruik altijd `.cjs` extensie voor scripts in de container (package.json heeft `"type": "module"`).

## Payload schema wijzigen

Na elke wijziging aan een collection of global:
1. `pnpm generate:types` — hergenereert `payload-types.ts`
2. Maak een migratie aan via de Payload CLI als de database al data bevat
