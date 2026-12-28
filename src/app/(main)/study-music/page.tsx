import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Study Music for Focus & Concentration: Free Online' },
  description:
    'Free study music for focus and concentration. Lofi hip-hop, chill beats, and ambient soundscapes to help you study better. No sign-up, any browser.',
  keywords: [
    'study music', 'study music for focus', 'study music concentration',
    'music to study to', 'best music for studying', 'lofi study music',
    'study beats', 'concentration music', 'focus music for studying',
    'music for studying and concentration', 'instrumental study music',
    'study music free', 'chill study music', 'music while studying',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/study-music',
    languages: {
      en: 'https://www.focusworkspace.app/study-music',
      vi: 'https://www.focusworkspace.app/vi/nhac-hoc-bai',
      'x-default': 'https://www.focusworkspace.app/study-music',
    },
  },
  openGraph: {
    title: 'Study Music for Focus & Concentration | LofiSpace',
    description: 'Free lofi study music — chill beats and ambient soundscapes to help you concentrate. No sign-up.',
    url: 'https://www.focusworkspace.app/study-music',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Music for Focus & Concentration | LofiSpace',
    description: 'Free study music online — lofi beats that actually help you concentrate.',
  },
}

const FAQ = [
  {
    q: 'Does music help with studying?',
    a: 'It can make studying more pleasant, which helps you start and stay. It doesn’t reliably improve memory. Lyrics are the clear problem: in a 2023 study they lowered scores on memory and reading tasks.',
  },
  {
    q: 'What is the best music to study to?',
    a: 'Something without words, at a low volume, that you don’t feel like skipping. Lofi, piano, ambient and film scores all fit. If you notice you are listening, change it or turn it off.',
  },
  {
    q: 'Is lofi music good for studying?',
    a: 'It is a safe choice, because it is slow, even and wordless. In a 2023 study instrumental lofi neither helped nor hurt compared with silence, so choose it for the mood.',
  },
  {
    q: 'What is the Mozart effect?',
    a: 'The Mozart effect is the popular claim that listening to Mozart temporarily boosts spatial reasoning. The original research (Rauscher et al., 1993) was limited in scope and has not reliably replicated. The broader takeaway from the research: enjoyable music can boost mood and motivation, which in turn can improve study performance — but there is no magic genre that makes you smarter.',
  },
  {
    q: 'Should I use headphones or speakers for study music?',
    a: 'Headphones if you share the space, speakers if you don’t. For long sessions keep the volume low enough to hear someone speak to you, and give your ears a rest in the breaks.',
  },
  {
    q: 'Is LofiSpace study music free?',
    a: 'Yes, completely free. No account, no subscription, no download. LofiSpace streams curated lofi playlists and lets you mix them with ambient sounds — all in your browser at no cost.',
  },
]

const GENRES = [
  { emoji: '🎧', label: 'Lofi hip-hop', desc: 'Mellow beats, jazzy chords, and a warm, nostalgic quality.' },
  { emoji: '🎹', label: 'Chillhop', desc: 'Slower lofi + jazz-influenced instrumentals. Great for reading and note-taking.' },
  { emoji: '🌊', label: 'Ambient electronic', desc: 'Atmospheric textures, minimal percussion. Ideal for deep focus and problem-solving.' },
  { emoji: '🎷', label: 'Jazz instrumentals', desc: 'Sophisticated harmonic complexity without being distracting. Perfect for creative work.' },
  { emoji: '🎼', label: 'Classical', desc: 'Baroque and classical-period piano. Calm and orderly, a common choice for maths and problem sets.' },
  { emoji: '🌿', label: 'Nature + music', desc: 'Lofi beats layered with rain, forest, or café sounds. The complete study environment.' },
]

const SCIENCE = [
  { title: 'Lyrics get in the way', body: <>Students in a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/" target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:text-violet-200">2023 study</a> did worse on memory and reading with songs that had words. Instrumental lofi made no clear difference either way.</> },
  { title: 'Mood counts', body: 'Music you like makes it easier to sit down and begin. For most people that is the real benefit.' },
  { title: 'Same music, same work', body: 'Keeping one playlist for studying can become a cue: when it starts, so do you. It also saves you choosing every day.' },
]

export default function StudyMusicPage() {
  const workspaceUrl = '/workspace?ls=lofi1&lv=70&at=rain:40,cafe:25&clk=1&pom=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Study Music', url: 'https://www.focusworkspace.app/study-music' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Study Music"
        description="Free study music for focus and concentration. Lofi hip-hop, chill beats, and ambient soundscapes to help you study better."
        url="https://www.focusworkspace.app/study-music"
        keywords={['study music', 'lofi study music', 'music for studying', 'concentration music']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Study Music', url: 'https://www.focusworkspace.app/study-music' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-violet-900/30 px-4 py-1 text-sm text-violet-300 ring-1 ring-violet-500/20">
            🎧 Lofi music · Ambient mixer · Free · No sign-up
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Study Music for <span className="text-violet-400">Focus & Concentration</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Lofi hip-hop and chill beats without lyrics, for homework, reading and long sessions.
            Mix music with ambient sounds — rain, café noise, and more — in our free interactive mixer.
            No sign-up, no download.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-violet-600 px-8 py-3 font-semibold text-white shadow-lg shadow-violet-900/40 hover:bg-violet-500 transition-colors"
            >
              Play Study Music →
            </Link>
            <Link
              href="/lofi-music"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Lofi Music
            </Link>
          </div>
          <LandingSoundBar />
        </div>

        {/* Genres */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Best Music Genres for Studying</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GENRES.map(g => (
              <div key={g.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <div className="mb-2 text-3xl">{g.emoji}</div>
                <h3 className="mb-1 font-semibold text-white text-sm">{g.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Science */}
        <section className="mb-16 rounded-2xl border border-violet-500/15 bg-violet-950/10 p-8">
          <h2 className="mb-6 text-xl font-bold text-white">What study music does, and doesn’t</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SCIENCE.map(s => (
              <div key={s.title}>
                <h3 className="mb-1 font-semibold text-white text-sm">{s.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended mixes */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white text-center">Top Study Music Combinations</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: '📚 Classic deep study', combo: 'Lofi 70% + Rain 45% + Café 25%', best: 'Reading, note-taking, homework' },
              { label: '💻 Coding & programming', combo: 'Synthwave lofi 70% + City 30%', best: 'Coding, technical writing, debugging' },
              { label: '✍️ Creative writing', combo: 'Lofi 65% + Café 40% + Rain 30%', best: 'Writing essays, brainstorming, journaling' },
              { label: '🧮 Maths & problem-solving', combo: 'Lofi 55% + Rain 50%', best: 'Maths, physics, analytical tasks' },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                <p className="text-xs text-violet-300/70 font-mono mb-2">{item.combo}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-violet-900/40 to-violet-800/10 border border-violet-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Ready to study with the perfect music?</h2>
          <p className="mb-6 text-white/55">Free forever. No account. Open in 10 seconds.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-violet-600 px-10 py-3 font-semibold text-white hover:bg-violet-500 transition-colors shadow-lg shadow-violet-900/30"
          >
            Play Study Music — Free →
          </Link>
        </div>

        <RelatedPages exclude="/study-music" />
      </div>
    </>
  )
}
