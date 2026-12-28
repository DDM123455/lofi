import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Free Brown Noise Online: Focus, ADHD & Deep Work' },
  description:
    'Play free brown noise online for focus, deep work and ADHD. Hear it on the page, then mix it with rain or lofi and add a timer. No ads, no sign-up.',
  keywords: [
    'brown noise', 'brown noise online', 'brown noise for focus', 'brown noise adhd',
    'brown noise free', 'brown noise for studying', 'brown noise sleep', 'brown noise anxiety',
    'brownian noise', 'brown noise generator online', 'deep brown noise', 'brown noise benefits',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/brown-noise',
    languages: {
      en: 'https://www.focusworkspace.app/brown-noise',
      vi: 'https://www.focusworkspace.app/vi/tieng-on-nau',
      'x-default': 'https://www.focusworkspace.app/brown-noise',
    },
  },
  openGraph: {
    title: 'Free Brown Noise Online — ADHD Focus & Deep Work | LofiSpace',
    description: 'Free brown noise for ADHD focus and deep work. Deep, warm low-frequency noise — mix with lofi music. No sign-up.',
    url: 'https://www.focusworkspace.app/brown-noise',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Brown Noise Online | LofiSpace',
    description: 'Free brown noise for ADHD focus and deep work. Mix with lofi music and ambient sounds.',
  },
}

const FAQ = [
  {
    q: 'What is brown noise?',
    a: 'Brown noise (also called Brownian noise or red noise) is a type of random noise with more energy concentrated in the lower frequencies. The result is a deep, rich rumbling sound — often described as resembling a strong waterfall, distant thunder, or a powerful fan. Unlike white noise, which has equal energy at all frequencies, brown noise rolls off sharply at higher frequencies, creating a warmer, deeper sound.',
  },
  {
    q: 'Why is brown noise so popular for ADHD?',
    a: 'Many people with ADHD say its low rumble helps them settle, and videos about it spread widely. Research has not caught up: a 2024 review found a small benefit from white and pink noise for young people with ADHD, but no studies of brown noise at all.',
  },
  {
    q: 'What is the difference between brown noise and white noise?',
    a: 'White noise has equal energy at every frequency and sounds like bright static. Brown noise puts most of its energy in the low end, so it sounds like a deep rumble, a distant waterfall or a plane cabin. Many people find brown noise easier to listen to for hours.',
  },
  {
    q: 'What is the difference between brown noise and pink noise?',
    a: 'Pink noise sits between white and brown. It sounds like steady rain, while brown noise is deeper, closer to strong wind. For pink noise here, use the Rain sound, which is made from it.',
  },
  {
    q: 'Does brown noise help with anxiety?',
    a: 'Some people find it calming, and it can cover sounds that put you on edge. It hasn’t been shown to treat anxiety. If anxiety is getting in your way, please talk to a professional.',
  },
  {
    q: 'Can I use brown noise for sleeping?',
    a: 'Yes, many people do. Keep the volume low and place the speaker away from your pillow. The sound loops for as long as the page stays open.',
  },
  {
    q: 'Is brown noise free on LofiSpace?',
    a: 'Yes. Brown noise is one of the ten sounds in the mixer, with its own volume slider. No account and no time limit.',
  },
]

const COMPARISON = [
  { label: 'Sound quality', white: 'Bright, static-like', brown: 'Deep, warm, rumbling' },
  { label: 'High frequencies', white: 'Strong', brown: 'Minimal' },
  { label: 'Low frequencies', white: 'Equal to highs', brown: 'Dominant' },
  { label: 'Listening fatigue', white: 'Higher over time', brown: 'Lower over time' },
  { label: 'ADHD focus', white: 'Good', brown: 'Often better' },
  { label: 'Sleep', white: 'Effective', brown: 'Often more natural' },
  { label: 'Natural analogy', white: 'TV static', brown: 'Waterfall, heavy wind' },
]

export default function BrownNoisePage() {
  const workspaceUrl = '/workspace?at=brown:60&pom=1&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Brown Noise', url: 'https://www.focusworkspace.app/brown-noise' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Brown Noise"
        description="Free brown noise online for ADHD focus, deep work, and anxiety relief. Mix with lofi music and ambient sounds."
        url="https://www.focusworkspace.app/brown-noise"
        keywords={['brown noise', 'brown noise online', 'brown noise adhd', 'brown noise for focus']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Brown Noise', url: 'https://www.focusworkspace.app/brown-noise' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-amber-950/40 px-4 py-1 text-sm text-amber-300 ring-1 ring-amber-700/30">
            🟤 Brown noise · ADHD focus · Deep work · Free
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Free <span className="text-amber-400">Brown Noise</span> Online
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Deep, warm brown noise for focus, deep work and sleep. Tap Brown noise below to hear it.
            Layer with heavy rain, lofi music, and other ambient sounds in our mixer —
            no ads, no sign-up, no download needed.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-amber-700 px-8 py-3 font-semibold text-white shadow-lg shadow-amber-950/40 hover:bg-amber-600 transition-colors"
            >
              Play Brown Noise →
            </Link>
            <Link
              href="/adhd-focus-room"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              ADHD Focus Room
            </Link>
          </div>
          <LandingSoundBar lead={['brown', 'white']} />
        </div>

        {/* What makes brown noise different */}
        <section className="mb-16 rounded-2xl border border-amber-700/20 bg-amber-950/10 p-8">
          <h2 className="mb-4 text-xl font-bold text-white">What Makes Brown Noise Different</h2>
          <div className="space-y-3 text-white/60 text-sm leading-relaxed">
            <p>
              All coloured noises (white, pink, brown) are forms of random sound that differ
              in how energy is distributed across frequencies. White noise: equal energy at
              every frequency. Pink noise: slightly more energy at lower frequencies.
              Brown noise: most energy concentrated in the lowest frequencies.
            </p>
            <p>
              The perceptual result of this difference is dramatic. White noise sounds like TV
              static — bright, sharp, uniform. Brown noise sounds like a distant waterfall,
              heavy wind, or the deep rumble of an aircraft. The warm, low-frequency character
              is why many people prefer brown noise for long sessions.
            </p>
            <p>
              What does the research say? <a href="https://pubmed.ncbi.nlm.nih.gov/38428577/" target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">A 2024 review</a> pooled 13
              studies of white and pink noise in young people with ADHD and found a small benefit on
              tasks. It found no studies of brown noise, and a slight drop in people without ADHD.
              So try it because you like the sound, and stop if it gets in the way.
            </p>
          </div>
        </section>

        {/* Comparison table */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Brown Noise vs White Noise</h2>
          <div className="overflow-x-auto rounded-xl border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/4">
                  <th className="py-3 px-5 text-left text-white/50 font-medium">Property</th>
                  <th className="py-3 px-5 text-left text-white/50 font-medium">White Noise</th>
                  <th className="py-3 px-5 text-left text-amber-300/80 font-medium">Brown Noise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISON.map(row => (
                  <tr key={row.label}>
                    <td className="py-3 px-5 text-white/60">{row.label}</td>
                    <td className="py-3 px-5 text-white/45">{row.white}</td>
                    <td className="py-3 px-5 text-amber-300/80">{row.brown}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Best uses */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Best Brown Noise Combinations</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { title: '🟤 Just brown noise', recipe: 'Brown noise 60%', desc: 'Start here. Give it ten minutes before you decide whether you like it.' },
              { title: '🎧 With lofi', recipe: 'Brown noise 40% + Lofi 45%', desc: 'The rumble covers the room, the beat keeps you company.' },
              { title: '🌧️ Storm cellar', recipe: 'Brown noise 40% + Rain 50% + Thunder 30%', desc: 'Deep and rough, for noisy flats and shared offices.' },
              { title: '🔥 Late evening', recipe: 'Brown noise 35% + Fire 40%', desc: 'Warm and low. Works well with the winter cabin scene.' },
            ].map(item => (
              <div key={item.title} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <h3 className="mb-1 font-semibold text-white text-sm">{item.title}</h3>
                <p className="text-xs font-mono text-amber-300/70 mb-2">{item.recipe}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-amber-950/50 to-orange-950/30 border border-amber-700/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Experience deep brown noise focus</h2>
          <p className="mb-6 text-white/55">
            Brown noise is already on when the workspace opens. Free, no sign-up.
          </p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-amber-700 px-10 py-3 font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg shadow-amber-950/40"
          >
            Play Brown Noise — Free →
          </Link>
        </div>

        <RelatedPages exclude="/brown-noise" />
      </div>
    </>
  )
}
