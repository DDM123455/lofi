import { IntentLink as Link } from '@/components/layout/IntentLink'
import { getBgPresetById } from '@/lib/backgrounds'

export interface SceneRoom {
  /** id in src/lib/backgrounds.ts */
  bg: string
  name: string
  desc: string
  /** rest of the /workspace query: stream, volumes, ambient mix */
  mix: string
}

/** Picture cards that open the workspace on one real scene. The text is written per page. */
export function SceneRooms({ title, intro, rooms }: { title: string; intro: string; rooms: SceneRoom[] }) {
  return (
    <section className="mb-16">
      <h2 className="mb-3 text-center text-2xl font-bold text-white">{title}</h2>
      <p className="mx-auto mb-8 max-w-2xl text-center text-white/60 leading-relaxed">{intro}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {rooms.map(r => {
          const bg = getBgPresetById(r.bg)
          if (!bg) return null
          return (
            <Link
              key={r.name}
              href={`/workspace?bgv=${encodeURIComponent(bg.url)}&bgo=40&${r.mix}&pom=1&clk=1`}
              className="group overflow-hidden rounded-2xl border border-white/8 bg-white/4 transition-all hover:border-violet-500/40 hover:bg-white/8"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static poster, served as an asset */}
              <img src={bg.poster} alt={`${r.name}: ${bg.label} scene`} width={640} height={360} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <div className="p-5">
                <h3 className="mb-1 font-semibold text-white group-hover:text-violet-300 transition-colors">{r.name}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{r.desc}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
