'use client'

import { ComposableMap, Geographies, Geography, type GeoFeature } from 'react-simple-maps'

const GEO_URL = '/countries-110m.json'

function isAntarcticGeo(geo: GeoFeature): boolean {
  const properties = geo.properties as { name?: string } | undefined
  return String(geo.id).padStart(3, '0') === '010' || /antarctic/i.test(properties?.name ?? '')
}

/**
 * Stille wereldkaart achter de werelddeelpillen op de homepage.
 * Met `highlight` (numerieke landcodes, bijvoorbeeld '380' voor Italië) krijgen
 * die landen `highlightFill`, zodat je laat zien waar Daley geweest is.
 */
export function ContinentMap({
  fill = '#d8d3cb',
  stroke = 'rgba(250,248,244,0.78)',
  highlight = [],
  highlightFill = 'var(--color-accent)',
  scale = 155,
  center = [12, 8],
  height,
}: {
  fill?: string
  stroke?: string
  highlight?: string[]
  highlightFill?: string
  scale?: number
  center?: [number, number]
  /** Hoogte van het tekenvlak (breedte is 800). Laat leeg voor de standaard 600. */
  height?: number
} = {}) {
  const gemarkeerd = new Set(highlight)
  return (
    <ComposableMap
      projection="geoNaturalEarth1"
      projectionConfig={{ scale, center }}
      height={height}
      style={{ width: '100%', height: '100%' }}
    >
      <Geographies geography={GEO_URL}>
        {({ geographies }: { geographies: GeoFeature[] }) =>
          geographies.map((geo) =>
            isAntarcticGeo(geo) ? null : (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill={gemarkeerd.has(String(geo.id).padStart(3, '0')) ? highlightFill : fill}
                stroke={stroke}
                strokeWidth={0.35}
                style={{
                  default: { outline: 'none' },
                  hover: { outline: 'none' },
                  pressed: { outline: 'none' },
                }}
              />
            ),
          )
        }
      </Geographies>
    </ComposableMap>
  )
}
