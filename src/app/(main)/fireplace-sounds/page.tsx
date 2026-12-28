import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Fireplace Sounds Free: Crackling Fire for Study | LofiSpace' },
  description:
    'Free fireplace sounds: crackling fire ambience for studying and relaxing. Mix the fire with lofi music or rain and add a Pomodoro timer. No sign-up.',
  keywords: [
    'fireplace sounds', 'crackling fire sounds', 'fireplace ambience',
    'fireplace sounds for studying', 'crackling fireplace', 'fire sounds online',
    'fireplace background noise', 'hearth sounds', 'cosy fireplace sounds',
    'fireplace sounds free', 'fire crackling sounds', 'fireplace white noise',
    'fire sounds for focus', 'fireplace asmr', 'crackling fire for sleep',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/fireplace-sounds',
    languages: {
      en: 'https://www.focusworkspace.app/fireplace-sounds',
      vi: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi',
      'x-default': 'https://www.focusworkspace.app/fireplace-sounds',
    },
  },
  openGraph: {
    title: 'Fireplace Sounds for Focus & Relaxation | LofiSpace',
    description: 'Free crackling fireplace sounds — cosy hearth ambience for studying, relaxation, and sleep. Mix with lofi music. No sign-up.',
    url: 'https://www.focusworkspace.app/fireplace-sounds',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fireplace Sounds for Focus & Relaxation | LofiSpace',
    description: 'Free fireplace sounds online — crackling fire for cosy study sessions and relaxation.',
  },
}

const FAQ = [
  {
    q: 'Why are fireplace sounds so relaxing?',
    a: 'A soft crackle over a low, steady rumble has no words and no sudden peaks. Most of us also connect it with warmth and evenings at home. In a 2014 study, blood pressure fell while people watched a fire with its sound on.',
  },
  {
    q: 'Do fireplace sounds help with studying?',
    a: 'They can cover small noises and make a desk feel cosier. There is no good evidence that fire sounds improve memory or grades. Use them if they help you stay in the chair.',
  },
  {
    q: 'Are fireplace sounds good for sleep?',
    a: 'Many people like them at bedtime. Keep the volume low, and leave out the music. If you fall asleep easily in silence, you don’t need them.',
  },
  {
    q: 'What is the best combination of sounds with a fireplace?',
    a: 'Fire and wind for a winter cabin, fire and rain for a stormy night, or fire and soft lofi for studying. The Cozy Cabin Winter scene opens with fire at 65% and wind at 30%.',
  },
  {
    q: 'Can fireplace sounds help with anxiety?',
    a: 'They may help you unwind for a while. They don’t treat anxiety. If worry keeps getting in the way of your days, talk to a doctor or counsellor.',
  },
  {
    q: 'Is LofiSpace fireplace sounds free?',
    a: 'Yes, completely free. No account, no subscription, no download. Open your browser and start your cosy study session immediately.',
  },
]

const VIBES = [
  { emoji: '🏔️', label: 'Mountain cabin', desc: 'Crackling fire with howling wind outside. The definitive winter study atmosphere — warm inside, wild outside.' },
  { emoji: '🌧️', label: 'Rainy evening', desc: 'Fire with rain on the windows. Two classic comfort sounds combined into one deeply relaxing mix.' },
  { emoji: '📚', label: 'Library fireplace', desc: 'Soft crackling, minimal ambience. The old-world reading room — focused and refined.' },
  { emoji: '☕', label: 'Café fireplace', desc: 'Gentle fire with distant café murmur. Social warmth without distraction.' },
  { emoji: '🎄', label: 'Winter night', desc: 'Crackling fire with soft snow outside. Pure cosy — reading, journaling, slow evenings.' },
  { emoji: '🌙', label: 'Late night fire', desc: 'Quiet house, just the fire. Meditative and focused — perfect for late-night creative work.' },
]

export default function FireplaceSoundsPage() {
  const workspaceUrl = '/workspace?at=fire:70,wind:30&ls=lofi4&lv=55&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Fireplace Sounds', url: 'https://www.focusworkspace.app/fireplace-sounds' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Fireplace Sounds"
        description="Free fireplace sounds online — crackling fire and cosy hearth ambience for studying, relaxation, and sleep."
        url="https://www.focusworkspace.app/fireplace-sounds"
        keywords={['fireplace sounds', 'crackling fire sounds', 'fireplace ambience', 'cosy fire sounds']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Fireplace Sounds', url: 'https://www.focusworkspace.app/fireplace-sounds' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-orange-900/30 px-4 py-1 text-sm text-orange-300 ring-1 ring-orange-500/20">
            🔥 Crackling fire · Cosy ambient · Free
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Fireplace Sounds for <span className="text-orange-400">Focus & Relaxation</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Free crackling fireplace sounds that create a warm, cosy study atmosphere
            wherever you are. Layer fire with wind, rain, and lofi music in our ambient mixer.
            No sign-up, no download, free forever.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-orange-700 px-8 py-3 font-semibold text-white shadow-lg shadow-orange-900/40 hover:bg-orange-600 transition-colors"
            >
              Play Fireplace Sounds →
            </Link>
            <Link
              href="/ambient-sounds"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Ambient Sounds
            </Link>
          </div>
          <LandingSoundBar stream="lofi4" />
        </div>

        {/* Vibes */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Fireplace Vibes — Choose Your Cosy Setting</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VIBES.map(v => (
              <div key={v.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <div className="mb-2 text-3xl">{v.emoji}</div>
                <h3 className="mb-1 font-semibold text-white text-sm">{v.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Science */}
        <section className="mb-16 rounded-2xl border border-orange-500/15 bg-orange-950/10 p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Why a fire is easy to work beside</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm text-white/55 leading-relaxed">
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">What one study measured</h3>
              <p>A University of Alabama researcher <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10429110/" target="_blank" rel="noopener noreferrer" className="text-orange-300 hover:text-orange-200">tested 226 adults</a> with a video of a fire. Blood pressure went down when the fire had its sound, and more so the longer people watched. The silent version didn’t do the same.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Two layers of sound</h3>
              <p>A low rumble fills the background and light crackles sit on top. The rumble covers noise in the house; the crackle stops it feeling like a machine.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">It sets an hour</h3>
              <p>Many people save the fire for evenings or winter. Turning it on marks the start of a session, and turning it off marks the end.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Pair it with a scene</h3>
              <p>The snowy cabin backgrounds in the workspace were made for this sound. Dim the picture if you are working late.</p>
            </div>
          </div>
        </section>

        {/* Mixes */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white text-center">Best Fireplace Sound Mixes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: '🏠 Cosy cabin study', combo: 'Fire 70% + Wind 30% + Lofi 60%', best: 'Reading, studying, long sessions' },
              { label: '🌧️ Stormy night', combo: 'Fire 65% + Rain 55% + Wind 25%', best: 'Writing, creative work, journaling' },
              { label: '😴 Sleep by the fire', combo: 'Fire 75% + Wind 20%', best: 'Falling asleep, deep relaxation' },
              { label: '☕ Fireplace café', combo: 'Fire 50% + Café 35% + Lofi 65%', best: 'Light studying, morning sessions' },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                <p className="text-xs text-orange-300/70 font-mono mb-2">{item.combo}</p>
                <p className="text-xs text-white/40">Best for: {item.best}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <h3 className="mb-2 font-semibold text-white text-sm">{q}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-orange-900/40 to-amber-900/20 border border-orange-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Cosy up and get focused</h2>
          <p className="mb-6 text-white/55">Free forever. No account. Runs in any browser. Open in 10 seconds.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-orange-700 px-10 py-3 font-semibold text-white hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/30"
          >
            Play Fireplace Sounds — Free →
          </Link>
        </div>

        <RelatedPages exclude="/fireplace-sounds" />
      </div>
    </>
  )
}
