'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { scheduleAlarm, type ScheduledAlarm } from './alarm'
import { StudyCat } from './StudyCat'
import { LOFI_STREAMS } from '@/lib/lofiStreams'
import { mediaUrl } from '@/lib/backgrounds'
import type { SynthNode } from '@/lib/ambientSynth'
import type { TimerStrings } from '@/lib/landings/types'

/**
 * A study timer that runs on the landing page itself: Pomodoro, stopwatch or countdown, over a
 * scene, with sounds and a log of today's sessions. Before this the timer pages only linked to
 * /workspace, so someone who searched "pomodoro timer" landed on a page without a timer.
 *
 * Timing is wall-clock (timestamps, never counted ticks) and the alarm is scheduled on the audio
 * clock plus a worker, as in MinuteTimer, so it also rings from a background tab.
 */
export type StudyMode = 'pomodoro' | 'stopwatch' | 'countdown'
export type StudyScene = 'room' | 'city' | 'rain' | 'beach' | 'cat'
type Phase = 'focus' | 'short' | 'long'
type Sound = 'rain' | 'cafe' | 'fire'
interface Entry { subject: string; secs: number }

const POSTER: Record<Exclude<StudyScene, 'cat'>, string> = {
  room: '/video/lofi-bedroom-poster.jpg', city: '/video/balcony-twilight-poster.jpg',
  rain: '/video/study-corner-poster.jpg', beach: '/video/beach-night-poster.jpg',
}
const SCENES: StudyScene[] = ['room', 'city', 'rain', 'beach', 'cat']
const SOUNDS: { id: Sound; icon: string }[] = [{ id: 'rain', icon: '🌧️' }, { id: 'cafe', icon: '☕' }, { id: 'fire', icon: '🔥' }]
const FOCUS_CHOICES = [25, 45, 50]
const COUNTDOWN_CHOICES = [15, 30, 45, 60, 90, 120]
const LOG_KEY = 'lofispace-study-log'
const ROUNDS = 4

const today = () => new Date().toLocaleDateString('en-CA')
function loadLog(): Entry[] {
  try {
    const l = JSON.parse(localStorage.getItem(LOG_KEY) || 'null')
    return l?.day === today() && Array.isArray(l.items) ? l.items.filter((e: Entry) => e && typeof e.secs === 'number') : []
  } catch { return [] }
}
function saveLog(items: Entry[]) { try { localStorage.setItem(LOG_KEY, JSON.stringify({ day: today(), items })) } catch { /* storage blocked */ } }

const fmt = (secs: number) => {
  const s = Math.max(0, secs), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60
  return `${h ? `${h}:` : ''}${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function StudyTimer({ t, mode: firstMode = 'pomodoro', scene: firstScene = 'room', countdown = 60, roomHref = '/workspace?pom=1&clk=1' }: {
  t: TimerStrings
  mode?: StudyMode
  scene?: StudyScene
  /** Minutes the countdown tab starts with. */
  countdown?: number
  roomHref?: string
}) {
  const [mode, setMode] = useState<StudyMode>(firstMode)
  const [scene, setScene] = useState<StudyScene>(firstScene)
  const [phase, setPhase] = useState<Phase>('focus')
  const [focusMin, setFocusMin] = useState(25)
  const [cdMin, setCdMin] = useState(countdown)
  const [rounds, setRounds] = useState(0)
  const [secs, setSecs] = useState(firstMode === 'stopwatch' ? 0 : firstMode === 'countdown' ? countdown * 60 : 25 * 60)
  // Running anchor (epoch ms): the end time when counting down, the virtual start when counting up.
  const [anchor, setAnchor] = useState<number | null>(null)
  const [ringing, setRinging] = useState(false)
  const [subject, setSubject] = useState('')
  const [log, setLog] = useState<Entry[]>([])
  const [on, setOn] = useState<Sound[]>([])
  const [lofi, setLofi] = useState(false)
  const [vol, setVol] = useState(0.5)
  const [big, setBig] = useState(false)

  const lengthOf = useCallback((m: StudyMode, p: Phase, f = focusMin, c = cdMin) =>
    m === 'stopwatch' ? 0 : m === 'countdown' ? c * 60 : p === 'focus' ? f * 60 : p === 'short' ? 5 * 60 : 15 * 60, [focusMin, cdMin])
  const full = lengthOf(mode, phase)
  const running = anchor != null
  const touched = running || ringing || secs !== full

  const ctxRef = useRef<AudioContext | null>(null)
  const alarmRef = useRef<ScheduledAlarm | null>(null)
  const rangRef = useRef(false)
  const ringingRef = useRef(false)
  const busRef = useRef<GainNode | null>(null)
  const nodesRef = useRef<Partial<Record<Sound, SynthNode>>>({})
  const loadingRef = useRef(new Set<Sound>())
  const workerRef = useRef<Worker | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const pageTitle = useRef('')

  useEffect(() => {
    pageTitle.current = document.title
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read storage after hydration on purpose
    setLog(loadLog())
    return () => { if (pageTitle.current) document.title = pageTitle.current }
  }, [])

  const addEntry = useCallback((entrySecs: number) => {
    if (entrySecs < 60) return
    const next = [...loadLog(), { subject: subject.trim().slice(0, 60), secs: Math.round(entrySecs) }].slice(-30)
    saveLog(next); setLog(next)
  }, [subject])

  const audio = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctxRef.current = new AC()
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume().catch(() => {})
    return ctxRef.current
  }, [])
  const quiet = () => { alarmRef.current?.stop(); alarmRef.current = null }

  const finish = useCallback(() => {
    if (ringingRef.current) return
    ringingRef.current = true
    setAnchor(null); setSecs(0); setRinging(true)
    const ctx = ctxRef.current
    if (ctx && !rangRef.current) { // the wall clock got here before the audio clock: ring now
      ctx.resume().catch(() => {})
      alarmRef.current?.stop()
      alarmRef.current = scheduleAlarm(ctx, 'chime', 0.7, ctx.currentTime)
      rangRef.current = true
    }
    if (mode === 'countdown' || phase === 'focus') addEntry(full)
    if (mode === 'pomodoro' && phase === 'focus') setRounds(r => r + 1)
  }, [mode, phase, full, addEntry])
  const finishRef = useRef(finish)
  useEffect(() => { finishRef.current = finish }, [finish])

  const begin = useCallback((from: number, m: StudyMode) => {
    setSecs(from)
    if (m === 'stopwatch') { setAnchor(Date.now() - from * 1000); return }
    const ctx = audio()
    quiet()
    rangRef.current = false
    alarmRef.current = scheduleAlarm(ctx, 'chime', 0.7, ctx.currentTime + from, () => { rangRef.current = true; finishRef.current() })
    setAnchor(Date.now() + from * 1000)
  }, [audio])

  const stopTo = useCallback((m: StudyMode, p: Phase, f?: number, c?: number) => {
    quiet(); ringingRef.current = false
    setRinging(false); setAnchor(null); setMode(m); setPhase(p)
    setSecs(lengthOf(m, p, f, c))
  }, [lengthOf])

  const next = useCallback((start: boolean) => {
    const p: Phase = phase !== 'focus' ? 'focus' : rounds > 0 && rounds % ROUNDS === 0 ? 'long' : 'short'
    stopTo('pomodoro', p)
    if (start) begin(lengthOf('pomodoro', p), 'pomodoro')
  }, [phase, rounds, stopTo, begin, lengthOf])

  const main = useCallback(() => {
    if (ringing) { if (mode === 'pomodoro') next(true); else stopTo(mode, 'focus'); return }
    if (running) {
      quiet()
      setSecs(mode === 'stopwatch' ? Math.floor((Date.now() - anchor) / 1000) : Math.max(1, Math.ceil((anchor - Date.now()) / 1000)))
      setAnchor(null)
    } else begin(secs, mode)
  }, [ringing, running, anchor, mode, secs, next, stopTo, begin])

  useEffect(() => {
    const up = mode === 'stopwatch'
    if (anchor == null || up) workerRef.current?.postMessage({})
    if (anchor == null) return
    if (!up) {
      if (!workerRef.current && typeof Worker !== 'undefined') {
        try { workerRef.current = new Worker('/timer-worker.js'); workerRef.current.onmessage = () => finishRef.current() } catch { /* ticker below still ends it */ }
      }
      workerRef.current?.postMessage({ endsAt: anchor })
    }
    const tick = () => {
      if (up) { setSecs(Math.floor((Date.now() - anchor) / 1000)); return }
      const left = Math.ceil((anchor - Date.now()) / 1000)
      if (left <= 0) finishRef.current(); else setSecs(left)
    }
    tick()
    const id = setInterval(tick, 250)
    document.addEventListener('visibilitychange', tick)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick) }
  }, [anchor, mode])

  const phaseName = mode === 'pomodoro' ? (phase === 'focus' ? t.focus : phase === 'short' ? t.shortBreak : t.longBreak) : mode === 'stopwatch' ? t.stopwatch : t.countdown
  useEffect(() => {
    if (!pageTitle.current) return
    document.title = ringing ? `⏰ ${t.timeUp}` : running ? `${fmt(secs)} · ${phaseName}` : pageTitle.current
  }, [ringing, running, secs, phaseName, t.timeUp])

  const toggleSound = async (id: Sound) => {
    const ctx = audio()
    const cur = nodesRef.current[id]
    if (cur) {
      cur.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
      setTimeout(() => cur.stop(), 600)
      delete nodesRef.current[id]
      setOn(a => a.filter(x => x !== id))
      return
    }
    if (loadingRef.current.has(id)) return // a second tap while the synth loads would start it twice
    loadingRef.current.add(id)
    setOn(a => [...a, id])
    const { buildSynthGraph } = await import('@/lib/ambientSynth').finally(() => loadingRef.current.delete(id))
    if (ctx.state === 'closed') return // left the page while the module loaded
    if (!busRef.current) { busRef.current = ctx.createGain(); busRef.current.gain.value = vol; busRef.current.connect(ctx.destination) }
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
    alarmRef.current?.stop()
    workerRef.current?.terminate()
    ctxRef.current?.close().catch(() => {})
    // A dev remount (Strict Mode) must not reuse what was just closed.
    ctxRef.current = null; busRef.current = null; workerRef.current = null
  }, [])

  // Native fullscreen where it exists, a fixed overlay on iPhone.
  const toggleBig = () => {
    if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return }
    if (big) { setBig(false); return }
    const el = cardRef.current
    if (el?.requestFullscreen) el.requestFullscreen().then(() => setBig(true)).catch(() => setBig(true)); else setBig(true)
  }
  useEffect(() => {
    const change = () => { if (!document.fullscreenElement) setBig(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setBig(false) }
    document.addEventListener('fullscreenchange', change)
    window.addEventListener('keydown', esc)
    return () => { document.removeEventListener('fullscreenchange', change); window.removeEventListener('keydown', esc) }
  }, [])

  const btn = 'inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
  const chip = (active: boolean) => `${btn} min-h-10 px-3.5 py-2 text-sm ${active ? 'bg-violet-500/30 text-white ring-1 ring-violet-300/70' : 'bg-black/30 text-white/80 ring-1 ring-white/15 hover:bg-white/15 hover:text-white'}`
  const total = log.reduce((a, e) => a + e.secs, 0)
  const lengths = mode === 'pomodoro' ? FOCUS_CHOICES : mode === 'countdown' ? COUNTDOWN_CHOICES : []

  return (
    <div className="mx-auto w-full max-w-2xl text-center" data-study-timer>
      <div ref={cardRef} className={`isolate flex flex-col items-center justify-center overflow-hidden bg-[#171226] px-4 py-6 text-white sm:px-8 ${big ? 'fixed inset-0 z-[60] h-full w-full' : 'relative min-h-[25rem] rounded-3xl border border-white/10 shadow-2xl shadow-black/40'}`}>
        {scene === 'cat'
          ? <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#3b2a63] via-[#2a1f4a] to-[#1a1430]" />
          : <>
              {/* eslint-disable-next-line @next/next/no-img-element -- small poster, images are unoptimized on Workers anyway */}
              <img src={mediaUrl(POSTER[scene])} alt="" width={1280} height={720} decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
            </>}

        <div className="flex flex-wrap justify-center gap-2" role="group">
          {(['pomodoro', 'stopwatch', 'countdown'] as const).map(m => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => { if (m !== mode) stopTo(m, 'focus') }} className={chip(mode === m)}>{t[m]}</button>
          ))}
        </div>

        {scene === 'cat' && <div className="mt-3"><StudyCat mood={ringing ? 'done' : mode === 'pomodoro' && phase !== 'focus' ? 'sleep' : running ? 'study' : 'idle'} /></div>}

        <p className="mt-4 text-sm font-medium text-white/80" aria-live="polite">{ringing ? t.timeUp : phaseName}</p>
        <div role="timer" dir="ltr" data-study-display className={`font-bold leading-none tracking-tight tabular-nums drop-shadow-[0_3px_18px_rgba(0,0,0,.6)] ${ringing ? 'text-amber-200' : ''} ${big ? 'text-[min(24vw,40vh)]' : 'text-[clamp(4rem,19vw,7.5rem)]'}`}>
          {fmt(secs)}
        </div>
        {mode === 'pomodoro' && (
          <div className="mt-2 flex gap-1.5" aria-hidden data-rounds={rounds}>
            {Array.from({ length: ROUNDS }, (_, i) => <span key={i} className={`h-2 w-2 rounded-full ${i < (rounds % ROUNDS || (rounds && phase !== 'focus' ? ROUNDS : 0)) ? 'bg-violet-300' : 'bg-white/25'}`} />)}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={main} data-study-start className={`${btn} h-14 min-w-[9rem] px-8 text-lg shadow-lg ${ringing ? 'bg-amber-300 text-[#2a1a05] hover:bg-amber-200' : 'bg-violet-600 text-white shadow-black/30 hover:bg-violet-500'}`}>
            {ringing ? t.stopAlarm : running ? t.pause : touched ? t.resume : t.start}
          </button>
          {touched && !ringing && <button type="button" onClick={() => stopTo(mode, phase)} className={chip(false)}>↺ {t.reset}</button>}
          {mode === 'pomodoro' && !ringing && <button type="button" onClick={() => next(false)} className={chip(false)}>{t.skip}</button>}
          {mode === 'stopwatch' && !running && secs >= 60 && <button type="button" onClick={() => { addEntry(secs); stopTo('stopwatch', 'focus') }} className={chip(true)}>✓ {t.save}</button>}
        </div>

        {lengths.length > 0 && !running && !ringing && (mode !== 'pomodoro' || phase === 'focus') && (
          <div className="mt-4 flex flex-wrap justify-center gap-2" role="group">
            {lengths.map(n => {
              const active = n === (mode === 'pomodoro' ? focusMin : cdMin)
              return <button key={n} type="button" aria-pressed={active} onClick={() => { if (mode === 'pomodoro') { setFocusMin(n); stopTo('pomodoro', 'focus', n) } else { setCdMin(n); stopTo('countdown', 'focus', undefined, n) } }} className={chip(active)}>{n} {t.minutes}</button>
            })}
          </div>
        )}
        <button type="button" onClick={toggleBig} aria-pressed={big} className={`${btn} mt-3 min-h-9 px-3 text-xs text-white/65 hover:text-white`}>⤢ {t.fullscreen}</button>
      </div>

      <div className="mt-4 grid gap-3 text-start sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="mb-2 text-xs font-semibold text-white/60">{t.scene}</p>
          <div className="flex flex-wrap gap-2">
            {SCENES.map(s => <button key={s} type="button" aria-pressed={scene === s} onClick={() => setScene(s)} className={chip(scene === s)}>{t.scenes[s]}</button>)}
          </div>
          <p className="mb-2 mt-4 text-xs font-semibold text-white/60">{t.sounds}</p>
          <div className="flex flex-wrap gap-2">
            {SOUNDS.map(s => <button key={s.id} type="button" aria-pressed={on.includes(s.id)} onClick={() => toggleSound(s.id)} className={chip(on.includes(s.id))}><span aria-hidden>{s.icon}</span>{t[s.id]}</button>)}
            <button type="button" aria-pressed={lofi} onClick={() => setLofi(v => !v)} className={chip(lofi)}><span aria-hidden>🎧</span>{t.lofi}</button>
          </div>
          <input type="range" min={0} max={1} step={0.05} value={vol} onChange={e => setVolume(Number(e.target.value))} aria-label={t.volume} className="mt-2 h-9 w-full cursor-pointer accent-violet-500" />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <label className="block text-xs font-semibold text-white/60">{t.subject}
            <input value={subject} maxLength={60} onChange={e => setSubject(e.target.value)} placeholder={t.subjectPlaceholder} className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-[#16132a] px-3 text-base font-normal text-white placeholder:text-white/35 sm:text-sm" />
          </label>
          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-white/60">
            <span>{t.today}{total > 0 && <span className="text-violet-200"> · {Math.round(total / 60)} {t.minutes}</span>}</span>
            {log.length > 0 && <button type="button" onClick={() => { saveLog([]); setLog([]) }} className="min-h-8 px-2 text-white/50 hover:text-white">{t.clear}</button>}
          </div>
          {log.length === 0
            ? <p className="mt-2 text-sm text-white/45">{t.empty}</p>
            : <ul className="mt-1 max-h-36 space-y-1 overflow-y-auto text-sm text-white/80" data-study-log>
                {log.map((e, i) => <li key={i} className="flex justify-between gap-3"><span className="truncate">{e.subject || t.focus}</span><span className="shrink-0 tabular-nums text-white/55">{Math.round(e.secs / 60)} {t.minutes}</span></li>)}
              </ul>}
          {/* Plain <a>: the workspace must load as its own document (its own headers and CSP). */}
          <a href={roomHref} className="mt-4 inline-block text-sm text-violet-300 hover:text-violet-200">{t.openRoom} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span></a>
        </div>
      </div>

      {lofi && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-black">
          <iframe title={t.lofi} src={`https://www.youtube-nocookie.com/embed/${LOFI_STREAMS[0].youtubeId}?autoplay=1&playsinline=1`} allow="autoplay; encrypted-media" className="aspect-video w-full" />
        </div>
      )}
    </div>
  )
}
