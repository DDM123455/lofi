'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { LOFI_STREAMS } from '@/lib/lofiStreams'
import type { SynthNode } from '@/lib/ambientSynth'

/**
 * A row of sound buttons for the landing pages, so the first tap already plays sound.
 * Before this, Play led to /workspace, where the visitor had to tap "Tap to start" a second
 * time before hearing anything. The hero's workspace link stays next to this row.
 *
 * Ambient sounds come from the same in-browser synth as the workspace and /N-minute-timer
 * (nothing to download); "Lofi music" opens a small YouTube player (youtube-nocookie, already
 * allowed by the site CSP's frame-src).
 */

type Lang = 'en' | 'vi'
type SoundId = 'rain' | 'cafe' | 'fire' | 'thunder' | 'forest' | 'wind' | 'city' | 'wave'

const LABELS: Record<Lang, Record<SoundId | 'lofi' | 'title' | 'volume' | 'player', string>> = {
  en: {
    rain: 'Rain', cafe: 'Café', fire: 'Fireplace', thunder: 'Thunder', forest: 'Forest', wind: 'Wind', city: 'City', wave: 'Ocean',
    lofi: 'Lofi music', title: 'Tap a sound to play it here', volume: 'Sound volume', player: 'Lofi music stream',
  },
  vi: {
    rain: 'Mưa', cafe: 'Quán cà phê', fire: 'Lò sưởi', thunder: 'Sấm', forest: 'Rừng', wind: 'Gió', city: 'Phố', wave: 'Sóng biển',
    lofi: 'Nhạc lofi', title: 'Chạm để nghe ngay tại đây', volume: 'Âm lượng', player: 'Nhạc lofi trực tuyến',
  },
}

const ICONS: Record<SoundId, string> = {
  rain: '🌧️', cafe: '☕', fire: '🔥', thunder: '⛈️', forest: '🌳', wind: '🍃', city: '🏙️', wave: '🌊',
}

const BASE: SoundId[] = ['rain', 'cafe', 'fire']

export function LandingSoundBar({ lang = 'en', lead, stream = 'lofi1' }: {
  lang?: Lang
  /** An extra sound shown first, for pages about a sound outside the base three (thunder, forest…). */
  lead?: SoundId
  /** Which lofi stream the "Lofi music" button plays (an id from LOFI_STREAMS). */
  stream?: string
}) {
  const t = LABELS[lang]
  const sounds: SoundId[] = lead && !BASE.includes(lead) ? [lead, ...BASE] : BASE
  const youtubeId = (LOFI_STREAMS.find(s => s.id === stream) ?? LOFI_STREAMS[0]).youtubeId

  const [on, setOn] = useState<SoundId[]>([])
  const [lofi, setLofi] = useState(false)
  const [vol, setVol] = useState(0.6)

  const ctxRef = useRef<AudioContext | null>(null)
  const busRef = useRef<GainNode | null>(null)
  const nodesRef = useRef<Partial<Record<SoundId, SynthNode>>>({})

  // Created and resumed inside the tap itself: mobile browsers only unlock audio there.
  const audio = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctxRef.current = new AC()
    }
    const ctx = ctxRef.current
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    if (!busRef.current) {
      busRef.current = ctx.createGain()
      busRef.current.gain.value = vol
      busRef.current.connect(ctx.destination)
    }
    return ctx
  }, [vol])

  const toggle = async (id: SoundId) => {
    const ctx = audio()
    const cur = nodesRef.current[id]
    if (cur) {
      cur.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
      setTimeout(() => cur.stop(), 600)
      delete nodesRef.current[id]
      setOn(a => a.filter(x => x !== id))
      return
    }
    setOn(a => [...a, id])
    const { buildSynthGraph } = await import('@/lib/ambientSynth')
    if (!busRef.current) return // unmounted while the synth module loaded
    const node = buildSynthGraph(ctx, id, busRef.current)
    node.gain.gain.setTargetAtTime(1, ctx.currentTime, 0.4)
    nodesRef.current[id] = node
  }

  const setVolume = (v: number) => {
    setVol(v)
    if (busRef.current && ctxRef.current) busRef.current.gain.setTargetAtTime(v, ctxRef.current.currentTime, 0.05)
  }

  useEffect(() => () => {
    Object.values(nodesRef.current).forEach(n => n?.stop())
    nodesRef.current = {}
    busRef.current = null
    ctxRef.current?.close().catch(() => {})
  }, [])

  const chip = (active: boolean) =>
    `inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${active ? 'bg-violet-500/25 text-violet-100 ring-1 ring-violet-400/60' : 'bg-white/[0.06] text-white/75 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`

  return (
    <div className="mx-auto mt-6 w-full max-w-xl" data-landing-sounds>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">{t.title}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {sounds.map(id => (
          <button key={id} type="button" onClick={() => toggle(id)} aria-pressed={on.includes(id)} className={chip(on.includes(id))}>
            <span aria-hidden>{ICONS[id]}</span>{t[id]}
          </button>
        ))}
        <button type="button" onClick={() => setLofi(v => !v)} aria-pressed={lofi} className={chip(lofi)}>
          <span aria-hidden>🎧</span>{t.lofi}
        </button>
      </div>
      {on.length > 0 && (
        <label className="mx-auto mt-3 flex max-w-xs items-center gap-3 text-sm text-white/60">
          <span aria-hidden>🔊</span>
          <input type="range" min={0} max={1} step={0.05} value={vol} onChange={e => setVolume(Number(e.target.value))} className="h-8 flex-1 cursor-pointer accent-violet-500" aria-label={t.volume} />
        </label>
      )}
      {lofi && (
        <div className="mx-auto mt-3 max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-black">
          <iframe
            title={t.player}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1`}
            allow="autoplay; encrypted-media"
            className="aspect-video w-full"
          />
        </div>
      )}
    </div>
  )
}
