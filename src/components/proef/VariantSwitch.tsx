'use client'

import { useState, useSyncExternalStore, type ReactNode } from 'react'

/**
 * Tijdelijk gereedschap om ontwerpvarianten op de echte pagina naast elkaar
 * te zetten. `VariantSlot` toont één van de varianten, `VariantPanel` is het
 * zwevende paneel waarmee je per sectie kiest. De keuze blijft bewaard in
 * deze browser. Weghalen zodra de ontwerpen gekozen zijn.
 */

const KEY = 'mtl-proef-varianten'
let keuzes: Record<string, number> = {}
let geladen = false
const luisteraars = new Set<() => void>()

function laad() {
  if (geladen || typeof window === 'undefined') return
  geladen = true
  try {
    keuzes = JSON.parse(window.localStorage.getItem(KEY) || '{}')
  } catch {
    keuzes = {}
  }
}

function abonneer(luisteraar: () => void) {
  laad()
  luisteraars.add(luisteraar)
  return () => {
    luisteraars.delete(luisteraar)
  }
}

function kies(id: string, index: number) {
  keuzes = { ...keuzes, [id]: index }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(keuzes))
  } catch {
    // Zonder opslag werkt het wisselen gewoon, alleen onthoudt hij het niet.
  }
  luisteraars.forEach((luisteraar) => luisteraar())
}

function useKeuze(id: string) {
  return useSyncExternalStore(
    abonneer,
    () => {
      laad()
      return keuzes[id] ?? 0
    },
    () => 0,
  )
}

function naarSectie(id: string) {
  const el = document.getElementById(`proef-${id}`)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 70
  window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
}

export function VariantSlot({ id, variants }: { id: string; variants: ReactNode[] }) {
  const keuze = Math.min(useKeuze(id), variants.length - 1)
  return <div id={`proef-${id}`}>{variants[keuze]}</div>
}

export type VariantSlotInfo = { id: string; naam: string; labels: string[] }

function SlotKeuze({ slot }: { slot: VariantSlotInfo }) {
  const keuze = Math.min(useKeuze(slot.id), slot.labels.length - 1)
  return (
    <div>
      <button
        type="button"
        onClick={() => naarSectie(slot.id)}
        className="mb-2 flex items-center gap-1.5 text-[14px] font-semibold text-cream hover:text-accent-light"
      >
        {slot.naam}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="flex flex-wrap gap-1.5">
        {slot.labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              kies(slot.id, i)
              naarSectie(slot.id)
            }}
            aria-pressed={keuze === i}
            className={`organic-btn px-3 py-1.5 text-[13px] transition-colors ${
              keuze === i ? 'bg-accent text-white' : 'bg-cream/10 text-cream/80 hover:bg-cream/20'
            }`}
          >
            {i === 0 ? label : `${i}. ${label}`}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Knoppen krijgen in de basislaag de displayletter; hier gewoon de broodletter. */
const PANEEL_CSS = '.proef-paneel, .proef-paneel button { font-family: var(--font-sans); text-transform: none; letter-spacing: normal; }'

export function VariantPanel({ slots }: { slots: VariantSlotInfo[] }) {
  const [open, setOpen] = useState(true)

  return (
    <>
    <style>{PANEEL_CSS}</style>
    <div className="proef-paneel fixed bottom-4 left-4 z-[60] max-w-[calc(100vw-2rem)]">
      {open ? (
        <div className="w-[380px] max-w-full rounded-3xl bg-forest-dark/95 p-5 text-cream backdrop-blur-md natural-shadow-box">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[15px] text-cream/70">Kies per sectie een ontwerp</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[13px] text-cream/60 hover:text-cream"
            >
              Verberg
            </button>
          </div>
          <div className="space-y-5">
            {slots.map((slot) => (
              <SlotKeuze key={slot.id} slot={slot} />
            ))}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="organic-btn bg-forest-dark px-5 py-3 text-[14px] text-cream natural-shadow-box hover:bg-accent"
        >
          Varianten
        </button>
      )}
    </div>
    </>
  )
}
