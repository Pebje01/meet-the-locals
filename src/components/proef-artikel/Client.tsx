'use client'

import { useEffect, useState } from 'react'

/** Dun balkje bovenaan dat meeloopt met hoe ver je in het verhaal bent. */
export function LeesVoortgang({ doel = 'artikel-tekst' }: { doel?: string }) {
  const [deel, setDeel] = useState(0)
  useEffect(() => {
    const el = document.getElementById(doel)
    if (!el) return
    const bij = () => {
      const r = el.getBoundingClientRect()
      const totaal = r.height - window.innerHeight * 0.6
      setDeel(Math.min(1, Math.max(0, -r.top / Math.max(1, totaal))))
    }
    bij()
    window.addEventListener('scroll', bij, { passive: true })
    window.addEventListener('resize', bij)
    return () => {
      window.removeEventListener('scroll', bij)
      window.removeEventListener('resize', bij)
    }
  }, [doel])
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${deel})` }} />
    </div>
  )
}

/** Houdt bij welke sectie in beeld is. */
export function useActieveSectie(ids: string[]) {
  const sleutel = ids.join('|')
  const [actief, setActief] = useState(ids[0] ?? '')
  useEffect(() => {
    const ids = sleutel.split('|')
    const bij = () => {
      let huidig = ids[0] ?? ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) huidig = id
      }
      setActief(huidig)
    }
    bij()
    window.addEventListener('scroll', bij, { passive: true })
    return () => window.removeEventListener('scroll', bij)
  }, [sleutel])
  return actief
}

/** Ontwerp B: genummerde hoofdstukken rechts in beeld. */
export function HoofdstukStippen({ hoofdstukken }: { hoofdstukken: { id: string; titel: string }[] }) {
  const actief = useActieveSectie(hoofdstukken.map((h) => h.id))
  return (
    <nav aria-label="Hoofdstukken" className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
      {hoofdstukken.map((h, i) => {
        const aan = h.id === actief
        return (
          <a key={h.id} href={`#${h.id}`} className="group flex items-center gap-3">
            <span
              className={`rounded-full bg-forest-dark/80 px-3 py-1 text-[13px] text-cream backdrop-blur-sm transition-opacity duration-300 ${
                aan ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              {h.titel}
            </span>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border text-[13px] transition-all duration-300 ${
                aan ? 'border-accent bg-accent text-cream' : 'border-forest/25 bg-cream/80 text-forest/60 backdrop-blur-sm'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
          </a>
        )
      })}
    </nav>
  )
}

/** Ontwerp C: inhoudsopgave in de zijbalk met een lijn die laat zien waar je bent. */
export function GidsInhoud({ secties }: { secties: { id: string; titel: string }[] }) {
  const actief = useActieveSectie(secties.map((s) => s.id))
  const index = Math.max(0, secties.findIndex((s) => s.id === actief))
  return (
    <nav aria-label="In dit verhaal">
      <h2 className="t-card mb-4 text-forest">In dit verhaal</h2>
      <ol className="relative space-y-3 border-l-2 border-forest/10 pl-5">
        <span
          aria-hidden
          className="absolute -left-[2px] top-0 w-[2px] bg-accent transition-all duration-500"
          style={{ height: `${((index + 1) / secties.length) * 100}%` }}
        />
        {secties.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`block text-[15px] leading-snug transition-colors ${
                s.id === actief ? 'font-medium text-accent' : 'text-forest/65 hover:text-forest'
              }`}
            >
              {s.titel}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Kopieert de link van de pagina. */
export function KopieerLink() {
  const [klaar, setKlaar] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(window.location.href).then(() => {
          setKlaar(true)
          setTimeout(() => setKlaar(false), 2000)
        })
      }}
      className="rounded-full border border-forest/15 px-4 py-2 text-[14px] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
    >
      {klaar ? 'Gekopieerd' : 'Kopieer link'}
    </button>
  )
}
