import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Forest Sounds for Focus & Relaxation: Free Online' },
  description:
    'Free forest sounds online: rustling leaves and wind through trees for studying, reading and relaxing. Mix with rain or lofi. No sign-up.',
  keywords: [
    'forest sounds', 'forest sounds for studying', 'nature sounds forest',
    'forest ambient sounds', 'forest sounds online', 'forest background noise',
    'birdsong sounds', 'nature sounds for focus', 'forest sounds free',
    'woodland sounds', 'forest meditation sounds', 'bird sounds forest',
    'nature sounds studying', 'forest ambience', 'forest white noise',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/forest-sounds',
    languages: {
      en: 'https://www.focusworkspace.app/forest-sounds',
      vi: 'https://www.focusworkspace.app/vi/am-thanh-rung',
      'x-default': 'https://www.focusworkspace.app/forest-sounds',
    },
  },
  openGraph: {
    title: 'Forest Sounds for Focus & Relaxation | LofiSpace',
    description: 'Free forest sounds — birds, rustling leaves, and natural ambient sounds for studying and relaxation. No sign-up.',
    url: 'https://www.focusworkspace.app/forest-sounds',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forest Sounds for Focus & Relaxation | LofiSpace',
    description: 'Free forest sounds online — natural ambience for studying, relaxation, and sleep.',
  },
}

const FAQ = [
  {
    q: 'Why are forest sounds good for studying?',
    a: 'Rustling leaves are soft, even and free of words, so they cover small noises without asking for attention. Many people find them gentler than static or music.',
  },
  {
    q: 'What is Attention Restoration Theory?',
    a: 'It is an idea from psychologists Rachel and Stephen Kaplan: time in nature lets tired attention recover, because natural scenes hold our interest without effort. Most of the evidence is about being outdoors or looking at nature. A recording is a smaller dose, so take the real walk when you can.',
  },
  {
    q: 'Are forest sounds good for sleep?',
    a: 'Some people like them at night. Use a low volume and no music. If any sound keeps you awake, silence is better.',
  },
  {
    q: 'Do nature sounds reduce stress?',
    a: 'They can help you relax for a while. In a small 2017 brain-imaging study from Brighton and Sussex Medical School, people’s heart activity looked more relaxed with natural sounds than with artificial ones. That is not a treatment for stress or anxiety.',
  },
  {
    q: 'What is the best nature sound for studying?',
    a: 'The one you forget about. Leaves are light and airy, rain is better at covering voices, and waves rise and fall more, which some people find distracting.',
  },
  {
    q: 'Is LofiSpace forest sounds free?',
    a: 'Yes, completely free. No account, no subscription, no download. The forest ambience and full ambient sound mixer run in any browser.',
  },
]

const SCENES = [
  { emoji: '🌅', label: 'Forest morning', desc: 'Dawn chorus, dew-wet leaves, gentle birdsong. Energising and fresh — perfect for early-morning study sessions.' },
  { emoji: '🌿', label: 'Deep woodland', desc: 'Dense canopy, distant birds, soft wind. A sense of depth and immersion. Great for long reading sessions.' },
  { emoji: '🏞️', label: 'Forest stream', desc: 'Babbling brook with forest ambient. Water sounds enhance the masking power and add rhythmic texture.' },
  { emoji: '🌧️', label: 'Forest rain', desc: 'Rain on leaves — a unique texture where rain is softened by the canopy. Deeply calming.' },
  { emoji: '🦅', label: 'Mountain forest', desc: 'Wind through pines, occasional bird calls. Sparse and open — reminiscent of high-altitude wilderness.' },
  { emoji: '🌙', label: 'Night forest', desc: 'Crickets, gentle wind, occasional owl. The opposite energy to morning — calming and meditative.' },
]

export default function ForestSoundsPage() {
  const workspaceUrl = '/workspace?at=forest:70,wind:30&ls=lofi4&lv=55&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Forest Sounds', url: 'https://www.focusworkspace.app/forest-sounds' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Forest Sounds"
        description="Free forest sounds online for studying, relaxation, and sleep. Rustling leaves and wind."
        url="https://www.focusworkspace.app/forest-sounds"
        keywords={['forest sounds', 'nature sounds', 'forest ambient', 'birdsong sounds']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Forest Sounds', url: 'https://www.focusworkspace.app/forest-sounds' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-green-900/30 px-4 py-1 text-sm text-green-300 ring-1 ring-green-500/20">
            🌿 Forest sounds · Nature ambient · Free
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Forest Sounds for <span className="text-green-400">Focus & Relaxation</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Immersive forest ambience — birds, rustling leaves, wind through trees —
            backed by neuroscience to restore attention and reduce stress.
            Mix with lofi music in our free ambient mixer. No sign-up, no download.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-green-700 px-8 py-3 font-semibold text-white shadow-lg shadow-green-900/40 hover:bg-green-600 transition-colors"
            >
              Play Forest Sounds →
            </Link>
            <Link
              href="/ambient-sounds"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Ambient Sounds
            </Link>
          </div>
          <LandingSoundBar lead="forest" stream="lofi4" />
        </div>

        {/* Scene types */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Forest Soundscapes — Choose Your Environment</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SCENES.map(s => (
              <div key={s.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <div className="mb-2 text-3xl">{s.emoji}</div>
                <h3 className="mb-1 font-semibold text-white text-sm">{s.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ART section */}
        <section className="mb-16 rounded-2xl border border-green-500/15 bg-green-950/10 p-8">
          <h2 className="mb-6 text-xl font-bold text-white">What we know about nature sounds</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm text-white/55 leading-relaxed">
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Relaxing, in a small study</h3>
              <p>Researchers in Brighton <a href="https://www.nature.com/articles/srep45273" target="_blank" rel="noopener noreferrer" className="text-green-300 hover:text-green-200">compared natural and artificial sounds</a> in 2017. With natural sounds, people’s heart activity pointed to rest rather than alertness.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Attention and nature</h3>
              <p>The Kaplans’ theory says nature lets tired attention recover. Outdoors is where that is best supported, so use these sounds at the desk and go outside in the break.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Softer than static</h3>
              <p>Leaves swell and thin out a little all the time. If white noise sounds harsh to you, this is a gentler way to cover a room.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">What you will hear here</h3>
              <p>Leaves and a light breeze. There is no birdsong in our forest sound, which keeps it even enough to work with.</p>
            </div>
          </div>
        </section>

        {/* Mixes */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white text-center">Best Forest Sound Mixes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: '📚 Forest study mix', combo: 'Forest 70% + Wind 25% + Lofi 55%', best: 'Reading, reviewing, general studying' },
              { label: '😴 Forest sleep mix', combo: 'Forest 65% + Wind 35%', best: 'Falling asleep, meditation, relaxation' },
              { label: '🌧️ Rainy forest mix', combo: 'Forest 60% + Rain 50% + Lofi 50%', best: 'Writing, journaling, creative work' },
              { label: '🧘 Restoration break', combo: 'Forest 80% + Wind 30%', best: 'Study breaks, mindfulness, stress relief' },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                <p className="text-xs text-green-300/70 font-mono mb-2">{item.combo}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-green-900/40 to-green-800/10 border border-green-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Step into the forest — from your desk</h2>
          <p className="mb-6 text-white/55">Free forever. No account. Runs in any browser. Open in 10 seconds.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-green-700 px-10 py-3 font-semibold text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-900/30"
          >
            Play Forest Sounds — Free →
          </Link>
        </div>

        <RelatedPages exclude="/forest-sounds" />
      </div>
    </>
  )
}
