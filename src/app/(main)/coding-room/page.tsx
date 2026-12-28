import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { WorkspacePreview } from '@/components/seo/WorkspacePreview'
import { EmbedThis } from '@/components/seo/EmbedThis'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Coding Room: Focus Music & Ambient Sounds for Developers' },
  description:
    'A dedicated online coding room with synthwave music, city ambience, dark UI and a Pomodoro timer. Built for developers who need to focus. Free.',
  keywords: [
    'coding room', 'coding music', 'programming focus music', 'developer study room',
    'synthwave coding', 'focus music coding', 'code with me', 'coding ambient sounds',
  ],
  openGraph: {
    title: 'Coding Room — LofiSpace',
    description: 'Synthwave music, dark UI, Pomodoro timer. Focus workspace for developers.',
    type: 'website',
    url: 'https://www.focusworkspace.app/coding-room',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coding Room — LofiSpace',
    description: 'Synthwave music, dark UI, Pomodoro timer. Focus workspace for developers.',
  },
  alternates: {
    canonical: 'https://www.focusworkspace.app/coding-room',
    languages: {
      en: 'https://www.focusworkspace.app/coding-room',
      vi: 'https://www.focusworkspace.app/vi/phong-hoc-lap-trinh',
      'x-default': 'https://www.focusworkspace.app/coding-room',
    },
  },
}

const FAQ = [
  {
    q: 'What music is best for coding?',
    a: 'Whatever you stop noticing. Many people pick instrumental tracks for reading and writing code, since words in a song compete with words on the screen. Our page on coding music breaks it down by task.',
  },
  {
    q: 'Can I play my own coding playlist?',
    a: 'Yes. Tap YouTube in the dock and paste any YouTube video or live stream link. Your ambient sound mix keeps playing underneath it.',
  },
  {
    q: 'Can I use this for long coding sessions?',
    a: 'Yes. Set longer rounds, for example 50 minutes with a 10-minute break, in the timer settings. The dashboard adds up your focus time by day.',
  },
  {
    q: 'Does it work offline?',
    a: 'The lofi music streams require internet. Ambient sounds, the timer, and all widgets work offline after the initial load.',
  },
]

const SETUPS = [
  { title: 'Building something new', time: '50 min / 10 min', mix: 'Synthwave at 50%, city at 20%', note: 'Write the first failing test, or the function signature, before you press Start. It gives the round a finish line.' },
  { title: 'Hunting a bug', time: '25 min / 5 min', mix: 'Rain at 60%, no music', note: 'Write down what you have ruled out when the bell rings. If two rounds pass without a new clue, explain the bug to someone.' },
  { title: 'Reviewing a pull request', time: '25 min / 5 min', mix: 'Lofi at 35%', note: 'One round for reading, one for comments. Reviews get careless after an hour.' },
  { title: 'Chores and migrations', time: '50 min / 10 min', mix: 'Your own playlist', note: 'Renames, config, dependency bumps. Paste any YouTube link in the dock and let it run.' },
]

export default function CodingRoomPage() {
  // Midnight Coding scene params
  const workspaceUrl =
    '/workspace?bgv=' +
    encodeURIComponent('/video/lofi-bedroom.mp4') +
    '&bgo=50&ls=lofi2&lv=70&at=city:30,wind:20&pom=1&clk=1&ac=22d3ee'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Coding Room', url: 'https://www.focusworkspace.app/coding-room' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Coding Room"
        description="Online coding focus room with synthwave music, city ambience and a Pomodoro timer."
        url="https://www.focusworkspace.app/coding-room"
        applicationCategory="DeveloperApplication"
        keywords={['coding room', 'programming music', 'developer focus', 'synthwave coding']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Coding Room', url: 'https://www.focusworkspace.app/coding-room' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-cyan-900/30 px-4 py-1 text-sm text-cyan-300 ring-1 ring-cyan-500/20">
            💻 Synthwave · Dark UI · Pomodoro
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            <span className="text-cyan-400">Coding</span> Room
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            A dark, distraction-free workspace built for developers. Synthwave beats, city rain
            ambience, any YouTube playlist and a Pomodoro timer — everything you need for a
            productive coding session.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-cyan-600 px-8 py-3 font-semibold text-white shadow-lg shadow-cyan-900/40 hover:bg-cyan-500 transition-colors"
            >
              Enter Coding Room →
            </Link>
            <Link
              href="/scenes"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Scenes
            </Link>
          </div>
          <LandingSoundBar stream="lofi2" />
          <WorkspacePreview name="coding" href={workspaceUrl} alt="Coding room: dark lofi bedroom scene with Pomodoro timer, to-do list and music dock" label="Enter the coding room" priority />
          <EmbedThis src={workspaceUrl} creditHref="/coding-room" creditText="Lofi coding room" />
        </div>

        <section className="mb-16">
          <h2 className="mb-3 text-center text-2xl font-bold text-white">Four setups for four kinds of work</h2>
          <p className="mx-auto mb-8 max-w-2xl text-center text-white/60 leading-relaxed">
            Coding is not one activity. These are starting points; the timer lengths and every volume can be changed in the room.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SETUPS.map(s => (
              <div key={s.title} className="rounded-2xl border border-cyan-500/15 bg-cyan-950/10 p-6">
                <h3 className="mb-1 font-semibold text-white">{s.title}</h3>
                <p className="mb-3 text-xs text-cyan-300/80">{s.time} · {s.mix}</p>
                <p className="text-sm text-white/60 leading-relaxed">{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-16 max-w-2xl space-y-4 leading-relaxed text-white/60">
          <h2 className="text-2xl font-bold text-white">Where it goes on your screen</h2>
          <p>
            On two monitors, put the room on the one you look at least and keep the editor on the other. On a
            laptop, leave it in a background tab. The time left shows in the tab title, so you can check it
            without leaving your code.
          </p>
          <p>
            Full screen works well on an old tablet propped beside the keyboard. The dark bedroom scene is the
            default here because it doesn’t glare next to a dark editor theme.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-white">Leave yourself a note before the break</h2>
          <p>
            The hard part of a break is coming back and rebuilding the picture in your head. Before you stand up,
            type one line in the task list: the file you were in and the next thing you meant to try. It takes
            ten seconds and saves the first five minutes of the next round.
          </p>
          <p>
            Choosing what to listen to is a topic of its own: see <Link href="/coding-music" className="text-cyan-300 hover:text-cyan-200">coding music by task</Link>.
            For long blocks without interruptions, the <Link href="/deep-work-room" className="text-cyan-300 hover:text-cyan-200">deep work room</Link> starts with a longer timer.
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-cyan-900/30 to-violet-900/20 border border-cyan-500/20 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Ready to ship something?</h2>
          <p className="mb-6 text-white/55">Open the coding room and enter the zone.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-cyan-600 px-10 py-3 font-semibold text-white hover:bg-cyan-500 transition-colors"
          >
            Open Coding Room — Free →
          </Link>
        </div>

        <RelatedPages exclude="/coding-room" />
      </div>
    </>
  )
}
