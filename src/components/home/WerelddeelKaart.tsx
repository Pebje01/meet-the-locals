'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ComposableMap, Geographies, Geography, type GeoFeature } from 'react-simple-maps'
import { KAART_WERELDDELEN, werelddeelVanLand, type WerelddeelWaarde } from '@/lib/werelddelen'

const GEO_URL = '/countries-110m.json'

const KLEUR = new Map(KAART_WERELDDELEN.map((w) => [w.value, w.kleur]))

const naarBlog = (value: string) => `/blog?werelddeel=${value}`

/**
 * Klikbare wereldkaart met de werelddeelknoppen ernaast. Elk werelddeel is één
 * vlak in een eigen tint: de landgrenzen hebben de kleur van het werelddeel,
 * zodat je alleen de werelddelen ziet. Ga je met de muis over een werelddeel
 * of een knop, dan lichten ze samen op. Een klik gaat naar de blog, gefilterd
 * op dat werelddeel.
 */
export function WerelddeelKaart() {
  const router = useRouter()
  const [actief, setActief] = useState<WerelddeelWaarde | null>(null)

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        <h2 className="t-h2 mb-4 text-cream">Ontdek de werelddelen</h2>
        <p className="t-lead mb-8 text-cream/70">
          Klik op een werelddeel voor de verhalen van daar.
        </p>
        <div className="flex flex-wrap gap-2.5">
          {KAART_WERELDDELEN.map((w) => (
            <Link
              key={w.value}
              href={naarBlog(w.value)}
              onMouseEnter={() => setActief(w.value)}
              onMouseLeave={() => setActief(null)}
              onFocus={() => setActief(w.value)}
              onBlur={() => setActief(null)}
              className={`pill flex items-center gap-2 border transition-colors ${
                actief === w.value ? 'border-cream bg-cream text-forest' : 'border-cream/20 bg-cream/5 text-cream'
              }`}
            >
              <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: w.kleur }} />
              {w.label}
            </Link>
          ))}
        </div>
      </div>

      {/* De knoppen hiernaast zijn de toegankelijke weg; de kaart is een extra voor wie met de muis klikt. */}
      <div className="relative lg:col-span-8" aria-hidden="true">
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{ scale: 165, center: [12, 22] }}
          height={430}
          style={{ width: '100%', height: '100%' }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }: { geographies: GeoFeature[] }) =>
              geographies.map((geo) => {
                const naam = (geo.properties as { name?: string } | undefined)?.name ?? ''
                const deel = werelddeelVanLand(naam)
                if (!deel) return null
                const kleur = KLEUR.get(deel)
                const gedimd = actief !== null && actief !== deel
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    tabIndex={-1}
                    fill={kleur}
                    // Rand in dezelfde kleur: geen landgrenzen, wel dichte naden tussen de landen.
                    stroke={kleur}
                    strokeWidth={0.5}
                    onMouseEnter={() => setActief(deel)}
                    onMouseLeave={() => setActief(null)}
                    onClick={() => router.push(naarBlog(deel))}
                    style={{
                      default: { outline: 'none', opacity: gedimd ? 0.3 : 1, transition: 'opacity 250ms ease', cursor: 'pointer' },
                      hover: { outline: 'none', opacity: 1, cursor: 'pointer' },
                      pressed: { outline: 'none', opacity: 1 },
                    }}
                  />
                )
              })
            }
          </Geographies>
        </ComposableMap>
      </div>
    </div>
  )
}
