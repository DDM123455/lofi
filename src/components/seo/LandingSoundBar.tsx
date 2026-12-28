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

type Lang = 'en' | 'vi' | 'es' | 'pt' | 'fr' | 'de' | 'ru' | 'ja' | 'ko' | 'zh' | 'id' | 'th' | 'tr' | 'ar' | 'fa'
type SoundId = 'rain' | 'cafe' | 'fire' | 'thunder' | 'forest' | 'wind' | 'city' | 'wave' | 'brown' | 'white'

const LABELS: Record<Lang, Record<SoundId | 'lofi' | 'title' | 'volume' | 'player', string>> = {
  en: {
    rain: 'Rain', cafe: 'Café', fire: 'Fireplace', thunder: 'Thunder', forest: 'Forest', wind: 'Wind', city: 'City', wave: 'Ocean', brown: 'Brown noise', white: 'White noise',
    lofi: 'Lofi music', title: 'Tap a sound to play it here', volume: 'Sound volume', player: 'Lofi music stream',
  },
  vi: {
    rain: 'Mưa', cafe: 'Quán cà phê', fire: 'Lò sưởi', thunder: 'Sấm', forest: 'Rừng', wind: 'Gió', city: 'Phố', wave: 'Sóng biển', brown: 'Tiếng ồn nâu', white: 'Tiếng ồn trắng',
    lofi: 'Nhạc lofi', title: 'Chạm để nghe ngay tại đây', volume: 'Âm lượng', player: 'Nhạc lofi trực tuyến',
  },
  es: {
    rain: 'Lluvia', cafe: 'Cafetería', fire: 'Chimenea', thunder: 'Truenos', forest: 'Bosque', wind: 'Viento', city: 'Ciudad', wave: 'Olas', brown: 'Ruido marrón', white: 'Ruido blanco',
    lofi: 'Música lofi', title: 'Toca un sonido para escucharlo aquí', volume: 'Volumen', player: 'Música lofi en directo',
  },
  pt: {
    rain: 'Chuva', cafe: 'Café', fire: 'Lareira', thunder: 'Trovão', forest: 'Floresta', wind: 'Vento', city: 'Cidade', wave: 'Ondas do mar', brown: 'Ruído marrom', white: 'Ruído branco',
    lofi: 'Música lofi', title: 'Toque em um som para ouvir aqui', volume: 'Volume', player: 'Música lofi ao vivo',
  },
  fr: {
    rain: 'Pluie', cafe: 'Café', fire: 'Cheminée', thunder: 'Tonnerre', forest: 'Forêt', wind: 'Vent', city: 'Ville', wave: 'Vagues', brown: 'Bruit brun', white: 'Bruit blanc',
    lofi: 'Musique lofi', title: 'Touchez un son pour l’écouter ici', volume: 'Volume', player: 'Musique lofi en direct',
  },
  de: {
    rain: 'Regen', cafe: 'Café', fire: 'Kamin', thunder: 'Donner', forest: 'Wald', wind: 'Wind', city: 'Stadt', wave: 'Meereswellen', brown: 'Braunes Rauschen', white: 'Weißes Rauschen',
    lofi: 'Lofi-Musik', title: 'Tippe auf einen Sound, um ihn hier zu hören', volume: 'Lautstärke', player: 'Lofi-Musik live',
  },
  ru: {
    rain: 'Дождь', cafe: 'Кафе', fire: 'Камин', thunder: 'Гром', forest: 'Лес', wind: 'Ветер', city: 'Город', wave: 'Морские волны', brown: 'Коричневый шум', white: 'Белый шум',
    lofi: 'Lofi-музыка', title: 'Нажмите на звук — он заиграет прямо здесь', volume: 'Громкость', player: 'Lofi-музыка онлайн',
  },
  ja: {
    rain: '雨', cafe: 'カフェ', fire: '暖炉', thunder: '雷', forest: '森', wind: '風', city: '街', wave: '波の音', brown: 'ブラウンノイズ', white: 'ホワイトノイズ',
    lofi: 'Lofi音楽', title: 'タップするとこのページで再生されます', volume: '音量', player: 'Lofi音楽ライブ配信',
  },
  ko: {
    rain: '빗소리', cafe: '카페', fire: '벽난로', thunder: '천둥', forest: '숲', wind: '바람', city: '도시', wave: '파도', brown: '브라운 노이즈', white: '백색소음',
    lofi: '로파이 음악', title: '소리를 누르면 여기서 바로 재생돼요', volume: '볼륨', player: '로파이 음악 라이브',
  },
  zh: {
    rain: '雨声', cafe: '咖啡馆', fire: '壁炉', thunder: '雷声', forest: '森林', wind: '风声', city: '城市', wave: '海浪', brown: '棕噪音', white: '白噪音',
    lofi: 'Lofi 音乐', title: '点击任意声音，直接在本页播放', volume: '音量', player: 'Lofi 音乐直播',
  },
  id: {
    rain: 'Hujan', cafe: 'Kafe', fire: 'Perapian', thunder: 'Petir', forest: 'Hutan', wind: 'Angin', city: 'Kota', wave: 'Ombak', brown: 'Brown noise', white: 'White noise',
    lofi: 'Musik lofi', title: 'Ketuk suara untuk memutarnya di sini', volume: 'Volume', player: 'Musik lofi live',
  },
  th: {
    rain: 'เสียงฝน', cafe: 'คาเฟ่', fire: 'เตาผิง', thunder: 'ฟ้าร้อง', forest: 'ป่า', wind: 'ลม', city: 'เมือง', wave: 'คลื่นทะเล', brown: 'บราวน์นอยส์', white: 'ไวท์นอยส์',
    lofi: 'เพลงโลไฟ', title: 'แตะเพื่อฟังเสียงได้ที่นี่เลย', volume: 'ระดับเสียง', player: 'ถ่ายทอดสดเพลงโลไฟ',
  },
  tr: {
    rain: 'Yağmur', cafe: 'Kafe', fire: 'Şömine', thunder: 'Gök gürültüsü', forest: 'Orman', wind: 'Rüzgâr', city: 'Şehir', wave: 'Dalga sesi', brown: 'Kahverengi gürültü', white: 'Beyaz gürültü',
    lofi: 'Lofi müzik', title: 'Bir sese dokun, burada çalsın', volume: 'Ses düzeyi', player: 'Canlı lofi müzik',
  },
  ar: {
    rain: 'مطر', cafe: 'مقهى', fire: 'مدفأة', thunder: 'رعد', forest: 'غابة', wind: 'رياح', city: 'مدينة', wave: 'أمواج البحر', brown: 'ضوضاء بنية', white: 'ضوضاء بيضاء',
    lofi: 'موسيقى لوفاي', title: 'اضغط على أي صوت ليعمل هنا', volume: 'مستوى الصوت', player: 'بث موسيقى لوفاي',
  },
  fa: {
    rain: 'باران', cafe: 'کافه', fire: 'شومینه', thunder: 'رعد و برق', forest: 'جنگل', wind: 'باد', city: 'شهر', wave: 'موج دریا', brown: 'نویز قهوه‌ای', white: 'نویز سفید',
    lofi: 'موسیقی لوفای', title: 'روی یک صدا بزنید تا همین‌جا پخش شود', volume: 'میزان صدا', player: 'پخش زندهٔ موسیقی لوفای',
  },
}

const ICONS: Record<SoundId, string> = {
  rain: '🌧️', cafe: '☕', fire: '🔥', thunder: '⛈️', forest: '🌳', wind: '🍃', city: '🏙️', wave: '🌊', brown: '🟤', white: '⚪',
}

const BASE: SoundId[] = ['rain', 'cafe', 'fire']

export function LandingSoundBar({ lang = 'en', lead, stream = 'lofi1' }: {
  lang?: Lang
  /** Extra sounds shown first, for pages about a sound outside the base three (thunder, brown noise…). */
  lead?: SoundId | SoundId[]
  /** Which lofi stream the "Lofi music" button plays (an id from LOFI_STREAMS). */
  stream?: string
}) {
  const t = LABELS[lang]
  const sounds: SoundId[] = [...new Set([...(lead ? [lead].flat() : []), ...BASE])]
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
