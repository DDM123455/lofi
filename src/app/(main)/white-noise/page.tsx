import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: 'Free White Noise Online — Focus, Study & Sleep',
  description:
    'Free white noise online for studying, focus, and sleep. Combine with lofi music and ambient sounds in our interactive mixer. No ads, no sign-up.',
  keywords: [
    'white noise', 'white noise online', 'white noise for studying', 'white noise free',
    'white noise for focus', 'white noise for sleep', 'white noise machine online',
    'white noise generator', 'white noise for concentration', 'white noise adhd',
    'white noise background', 'free white noise',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/white-noise',
    languages: {
      en: 'https://www.focusworkspace.app/white-noise',
      vi: 'https://www.focusworkspace.app/vi/am-thanh-trang-tap-trung',
      'x-default': 'https://www.focusworkspace.app/white-noise',
    },
  },
  openGraph: {
    title: 'Free White Noise Online — Focus, Study & Sleep | LofiSpace',
    description: 'Free white noise for studying and sleep. Mix with lofi music and ambient sounds. No ads. No sign-up.',
    url: 'https://www.focusworkspace.app/white-noise',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free White Noise Online | LofiSpace',
    description: 'Free white noise online — mix with lofi music and ambient sounds for focus or sleep.',
  },
}

const NOISE_TYPES = [
  {
    name: 'White Noise',
    emoji: '⬜',
    freq: 'Equal energy across all frequencies',
    analogy: 'A TV with no signal',
    best: 'Maximum noise masking, sleep',
    feel: 'Sharp, bright, uniform',
    color: 'text-white',
  },
  {
    name: 'Pink Noise',
    emoji: '🩷',
    freq: 'More energy in lower frequencies',
    analogy: 'Steady rainfall',
    best: 'Sleep, relaxation, focus',
    feel: 'Balanced, natural, softer than white',
    color: 'text-pink-300',
  },
  {
    name: 'Brown Noise',
    emoji: '🟤',
    freq: 'Most energy in lowest frequencies',
    analogy: 'Deep waterfall, heavy wind',
    best: 'ADHD focus, deep work, anxiety',
    feel: 'Deep, warm, rumbling',
    color: 'text-amber-300',
  },
]

const FAQ = [
  {
    q: 'What is white noise?',
    a: 'White noise contains all frequencies at equal intensity — similar to how white light contains all wavelengths. When played as sound, it produces a consistent "shhhh" that covers a broad frequency range. This makes it effective at masking other sounds, because it provides a uniform auditory floor across all pitches.',
  },
  {
    q: 'Does white noise help with focus?',
    a: 'It helps when the problem is other noise: voices, doors, traffic. In a quiet room it may do nothing, and one 2024 review found it slightly lowered task scores in people without ADHD. Try a session with it and one without.',
  },
  {
    q: 'What is the difference between white, pink, and brown noise?',
    a: 'White noise: equal energy at all frequencies — bright, consistent hiss. Pink noise: more energy in lower frequencies — softer, more natural (similar to rain). Brown noise: most energy in very low frequencies — deep, warm rumble (like strong wind or a waterfall). Brown noise is often described as more pleasant for long-term listening than white noise.',
  },
  {
    q: 'Is white noise good for ADHD?',
    a: 'There is some evidence. A 2024 review of 13 studies found a small improvement on tasks with white or pink noise in children and young adults with ADHD. It is a small effect, not a replacement for treatment.',
  },
  {
    q: 'Can white noise damage your hearing?',
    a: 'Loud sound can, whatever its colour. Keep it low enough to talk over, take breaks, and be extra careful with headphones and with children.',
  },
  {
    q: 'Can I mix white noise with music?',
    a: 'Yes. White noise has its own slider in the mixer, next to brown noise, rain and wind. Start with the noise low, then bring the music up until it is just audible.',
  },
  {
    q: 'Is LofiSpace\'s white noise free?',
    a: 'Yes, completely free. No account, no subscription, no time limits. All ambient sounds and the full mixer are free forever.',
  },
]

export default function WhiteNoisePage() {
  const workspaceUrl = '/workspace?at=white:50&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'White Noise', url: 'https://www.focusworkspace.app/white-noise' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace White Noise"
        description="Free white noise online for focus, studying and sleep. Mix with lofi music and ambient sounds in an interactive mixer."
        url="https://www.focusworkspace.app/white-noise"
        keywords={['white noise', 'white noise online', 'white noise for studying', 'white noise free']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'White Noise', url: 'https://www.focusworkspace.app/white-noise' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-slate-800/50 px-4 py-1 text-sm text-slate-300 ring-1 ring-slate-500/20">
            ⬜ White noise · Pink noise · Brown noise · Free
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Free <span className="text-slate-300">White Noise</span> Online
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Free white noise and brown noise for studying, focus, and sleep. Tap a button below to hear them.
            Combine with lofi music and other ambient sounds in our interactive mixer —
            each with independent volume control. No ads, no sign-up, works anywhere.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-slate-600 px-8 py-3 font-semibold text-white shadow-lg shadow-slate-900/40 hover:bg-slate-500 transition-colors"
            >
              Play White Noise →
            </Link>
            <Link
              href="/brown-noise"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Try Brown Noise
            </Link>
          </div>
          <LandingSoundBar lead={['white', 'brown']} />
        </div>

        {/* Noise types comparison */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">White, Pink & Brown Noise — Which Is Right for You?</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {NOISE_TYPES.map(n => (
              <div key={n.name} className="rounded-2xl border border-white/8 bg-white/4 p-6">
                <div className="mb-3 text-3xl">{n.emoji}</div>
                <h3 className={`mb-1 font-bold text-lg ${n.color}`}>{n.name}</h3>
                <p className="text-xs text-white/35 mb-3">{n.freq}</p>
                <div className="space-y-2 text-xs text-white/55">
                  <div><span className="text-white/35">Like: </span>{n.analogy}</div>
                  <div><span className="text-white/35">Feel: </span>{n.feel}</div>
                  <div><span className="text-white/35">Best for: </span>{n.best}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How white noise works */}
        <section className="mb-16 rounded-2xl border border-slate-500/15 bg-slate-900/20 p-8">
          <h2 className="mb-4 text-xl font-bold text-white">How White Noise Masks Distractions</h2>
          <div className="space-y-3 text-white/60 text-sm leading-relaxed">
            <p>
              Your auditory system is constantly scanning the environment for novel or unexpected
              sounds. Each time something new occurs — a door closing, someone coughing, a
              notification chime — your brain involuntarily redirects attention to assess the
              sound. This is an evolutionary survival mechanism.
            </p>
            <p>
              White noise fills the gaps. With a constant hiss in the background, a cough or a door
              stands out much less, so you look up less often.
            </p>
            <p>
              It is most useful in open offices, dorms and shared rooms. If your room is already
              quiet, you may work better without it.
            </p>
          </div>
        </section>

        {/* Best for studies */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Best White Noise Combinations for Studying</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { title: '📚 Plain white noise', recipe: 'White noise 40%', desc: 'Nothing else. The simplest way to hide voices and keyboard clatter.' },
              { title: '🎧 With music', recipe: 'White noise 25% + Lofi music 50%', desc: 'The hiss covers the room and the music takes the edge off it.' },
              { title: '🌧️ Softer version', recipe: 'Rain 60% + White noise 15%', desc: 'If pure static sounds harsh, let rain do most of the work.' },
              { title: '🌙 For the evening', recipe: 'Brown noise 50% + Rain 30%', desc: 'Lower and darker than white noise. Keep the volume down at bedtime.' },
            ].map(item => (
              <div key={item.title} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <h3 className="mb-1 font-semibold text-white text-sm">{item.title}</h3>
                <p className="text-xs font-mono text-slate-300/70 mb-2">{item.recipe}</p>
                <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-slate-800/60 to-slate-900/40 border border-slate-600/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Block out the noise and focus</h2>
          <p className="mb-6 text-white/55">
            White noise is already on when the workspace opens. Add rain, music or a timer. No sign-up.
          </p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-slate-600 px-10 py-3 font-semibold text-white hover:bg-slate-500 transition-colors shadow-lg shadow-slate-900/30"
          >
            Play White Noise — Free →
          </Link>
        </div>

        <RelatedPages exclude="/white-noise" />
      </div>
    </>
  )
}
