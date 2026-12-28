import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { WorkspacePreview } from '@/components/seo/WorkspacePreview'
import { EmbedThis } from '@/components/seo/EmbedThis'
import { SceneRooms, type SceneRoom } from '@/components/seo/SceneRooms'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Anime Study Room: Japanese Aesthetic Study Space' },
  description:
    'Study in a cosy anime-inspired room with Japanese lofi music, rain sounds, cherry blossom backgrounds and a Pomodoro timer. Free online aesthetic study room.',
  keywords: [
    'anime study room', 'japanese study room', 'aesthetic study room', 'lofi anime',
    'study with me anime', 'japanese aesthetic workspace', 'cozy anime room', 'study music anime',
  ],
  openGraph: {
    title: 'Anime Study Room — LofiSpace',
    description: 'Japanese aesthetic study space with lofi music, rain sounds & Pomodoro timer. Free.',
    type: 'website',
    url: 'https://www.focusworkspace.app/anime-study-room',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anime Study Room — LofiSpace',
    description: 'Japanese aesthetic study space with lofi music, rain sounds & Pomodoro timer.',
  },
  alternates: {
    canonical: 'https://www.focusworkspace.app/anime-study-room',
    languages: {
      en: 'https://www.focusworkspace.app/anime-study-room',
      vi: 'https://www.focusworkspace.app/vi/phong-hoc-anime',
      'x-default': 'https://www.focusworkspace.app/anime-study-room',
    },
  },
}

const FAQ = [
  {
    q: 'What is an anime study room?',
    a: 'A study page with a hand-drawn, anime-style scene behind your timer and to-do list. Here the scenes move slowly, with lofi music and rain you can turn up or down.',
  },
  {
    q: 'Can I study with an anime character on screen?',
    a: 'Yes. In the bedroom scene a girl sits at her desk with her back to you while a cat sleeps on the bed. In the sunset scene someone sits on a bench looking over the valley. They are original characters, not from a series.',
  },
  {
    q: 'Can I use a scene from my favourite anime?',
    a: 'You can paste any YouTube link in the workspace, so an ambience video of a show you like can play while you work. We don’t offer clips from anime series ourselves.',
  },
  {
    q: 'Is there an anime study timer?',
    a: 'Yes. Every room has a Pomodoro timer. If you want only the clock over an anime scene, use the anime Pomodoro timer page.',
  },
  {
    q: 'Does it work on a phone or tablet?',
    a: 'Yes, in the browser. On a tablet beside your notebook it makes a nice moving picture frame with a timer in it.',
  },
]

const ROOMS: SceneRoom[] = [
  { bg: 'lofi-bedroom', name: 'Late night, city window', mix: 'ls=lofi1&lv=65&at=rain:55', desc: 'She is still at her desk, the cat has given up. Purple light, rain and a steady beat for homework that runs past ten.' },
  { bg: 'balcony-twilight', name: 'Balcony after sunset', mix: 'ls=lofi1&lv=50&at=wind:20,city:15', desc: 'Tea on the table, a book left open, lights strung over the plants. Slower and softer, good for reading.' },
  { bg: 'city-sunset', name: 'Bench above the town', mix: 'ls=lofi4&lv=55&at=wind:25', desc: 'An orange sky, a bicycle and a long view. For the last session of the afternoon, or planning tomorrow.' },
  { bg: 'beach-night', name: 'Moonlit shore', mix: 'ls=lofi1&lv=40&at=wave:55', desc: 'Blue, empty and quiet, with waves. The one to choose when characters on screen distract you.' },
]

export default function AnimeStudyRoomPage() {
  // Tokyo Cafe Rain scene params
  const workspaceUrl =
    '/workspace?bgv=' +
    encodeURIComponent('/video/lofi-bedroom.mp4') +
    '&bgo=40&ls=lofi1&lv=65&at=rain:55,cafe:35&pom=1&clk=1&ac=a78bfa'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Anime Study Room', url: 'https://www.focusworkspace.app/anime-study-room' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Anime Study Room"
        description="Japanese aesthetic virtual study room with lofi music, rain ambience and Pomodoro timer."
        url="https://www.focusworkspace.app/anime-study-room"
        keywords={['anime study room', 'japanese aesthetic', 'lofi anime', 'study with me']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Anime Study Room', url: 'https://www.focusworkspace.app/anime-study-room' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-pink-900/30 px-4 py-1 text-sm text-pink-300 ring-1 ring-pink-500/20">
            🌸 Japanese aesthetic · Rain sounds · Free
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            <span className="text-pink-400">Anime</span> Study Room
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            A girl at her desk, a sleeping cat, rain on the window. Open an anime-style room with
            soft lofi and a timer, and study beside a scene where someone else is working too.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-pink-600 px-8 py-3 font-semibold text-white shadow-lg shadow-pink-900/40 hover:bg-pink-500 transition-colors"
            >
              Enter Anime Room →
            </Link>
            <Link
              href="/scenes"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Scenes
            </Link>
          </div>
          <LandingSoundBar />
          <WorkspacePreview name="anime" href={workspaceUrl} alt="Anime study room: a cosy lofi bedroom scene with Pomodoro timer and to-do list" label="Enter the anime room" priority />
          <EmbedThis src={workspaceUrl} creditHref="/anime-study-room" creditText="Anime study room" />
        </div>

        <SceneRooms
          title="Four anime-style rooms"
          intro="Each card opens that scene with its own sounds and a timer. Switch scenes inside the room at any time; your timer keeps running."
          rooms={ROOMS}
        />

        <section className="mx-auto mb-16 max-w-2xl space-y-4 leading-relaxed text-white/60">
          <h2 className="text-2xl font-bold text-white">Studying next to a drawing</h2>
          <p>
            The girl with headphones, a lamp and a rainy window became a study picture because nothing happens in
            it. She writes, the cat breathes, the lights blink. You glance up, see someone still working, and go
            back to your page.
          </p>
          <p>
            It works best when the scene stays in the corner of your eye. Keep your book or document in front, put
            the room on a second screen or a tablet, and dim the picture if your eyes keep drifting to it. The
            background has its own brightness slider.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-white">Animedoro: when an episode is the reward</h2>
          <p>
            Some students swap the five-minute break for an episode: 40 to 60 minutes of work, then about 20
            minutes of anime. The long block suits essays and problem sets. The danger is the next-episode button,
            so set a countdown for the break as well. The <Link href="/anime-pomodoro-timer" className="text-pink-300 hover:text-pink-200">anime
            Pomodoro timer</Link> page explains how to set both lengths.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-white">Japanese study room, without the train ride</h2>
          <p>
            In Japan a <em>jishūshitsu</em> is a silent self-study room where each person gets a desk and a lamp and
            nobody talks. This page borrows that idea: one desk, one lamp, one task. Reading in Japanese?
            There is a <Link href="/ja/online-jishushitsu" hrefLang="ja" className="text-pink-300 hover:text-pink-200">page about it in Japanese</Link>.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">FAQ</h2>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-pink-900/30 to-violet-900/20 border border-pink-500/20 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Start studying now</h2>
          <p className="mb-6 text-white/55">No account. No download. Just open and focus.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-pink-600 px-10 py-3 font-semibold text-white hover:bg-pink-500 transition-colors"
          >
            Open Anime Study Room — Free →
          </Link>
        </div>

        <RelatedPages exclude="/anime-study-room" />
      </div>
    </>
  )
}
