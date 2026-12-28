import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { WorkspacePreview } from '@/components/seo/WorkspacePreview'
import { EmbedThis } from '@/components/seo/EmbedThis'
import { StudyTimer } from '@/components/timer/StudyTimer'
import { EN_TIMER } from '@/lib/landings/en'

export const metadata: Metadata = {
  title: { absolute: 'Focus Room: Free Online Room to Focus & Study | LofiSpace' },
  description:
    'A free online focus room: a calm scene, ambient sounds, lofi music and a Pomodoro timer in one tab. No sign-up, no camera. Open it and start studying.',
  keywords: [
    'focus room', 'deep focus', 'focus workspace online', 'pomodoro focus room',
    'concentration room', 'deep work workspace', 'flow state workspace', 'minimal study room',
  ],
  openGraph: {
    title: 'Focus Room Online — Free Virtual Focus Room | LofiSpace',
    description: 'Minimal focus room with ambient sounds, Pomodoro timer and XP rewards. Enter flow state.',
    type: 'website',
    url: 'https://www.focusworkspace.app/focus-room',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Focus Room Online — LofiSpace',
    description: 'Minimal focus room with ambient sounds, Pomodoro timer and XP rewards.',
  },
  alternates: {
    canonical: 'https://www.focusworkspace.app/focus-room',
    languages: {
      en: 'https://www.focusworkspace.app/focus-room',
      vi: 'https://www.focusworkspace.app/vi/khong-gian-tap-trung',
      'x-default': 'https://www.focusworkspace.app/focus-room',
    },
  },
}

const FAQ = [
  {
    q: 'What is a focus room?',
    a: 'A focus room is a minimal, distraction-free workspace designed specifically to help you enter and maintain deep concentration — often called a "flow state".',
  },
  {
    q: 'What makes this different from just playing music?',
    a: 'The combination of structured Pomodoro intervals, a todo list, XP progress tracking and optimised ambient sound creates a system — not just background noise. Doing it the same way each day makes starting easier.',
  },
  {
    q: 'How many Pomodoros should I do per day?',
    a: 'Start with four and see how you feel. Many people run out of good focus after four to six hours of real work, so eight to twelve rounds is a very full day. LofiSpace tracks your streak if you want to build the habit.',
  },
  {
    q: 'Can I share my focus room settings with others?',
    a: 'Yes. Customise the workspace and copy the URL — it encodes all your settings. Share the link and anyone can open your exact setup.',
  },
]

const BENEFITS = [
  { emoji: '🧠', title: 'Easier to Start', desc: 'The same scene and sound each time, so there is nothing to set up or choose.' },
  { emoji: '⏱️', title: 'Structured Sessions', desc: 'Pomodoro rounds give you a clear end and a break before you are worn out.' },
  { emoji: '📈', title: 'Track Progress', desc: 'XP, streaks and daily logs make your effort visible and motivating.' },
  { emoji: '🔇', title: 'Minimal Distractions', desc: 'Clean UI, no notifications, no social features — just work.' },
]

export default function FocusRoomPage() {
  // Thunderstorm Focus scene — high-focus preset
  const workspaceUrl =
    '/workspace?bgv=' +
    encodeURIComponent('/video/study-corner.mp4') +
    '&bgo=60&ls=lofi1&lv=50&at=thunder:60,rain:70&pom=1&clk=1&ac=818cf8'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Focus Room', url: 'https://www.focusworkspace.app/focus-room' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Focus Room"
        description="Minimal deep-focus workspace with ambient sounds, Pomodoro timer and XP progress tracking."
        url="https://www.focusworkspace.app/focus-room"
        keywords={['focus room', 'deep work', 'pomodoro', 'flow state', 'concentration']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Focus Room', url: 'https://www.focusworkspace.app/focus-room' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-indigo-900/30 px-4 py-1 text-sm text-indigo-300 ring-1 ring-indigo-500/20">
            🎯 Deep Work · Pomodoro · Flow State
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            <span className="text-indigo-400">Focus</span> Room
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            A minimal, distraction-free workspace built for deep work. Thunderstorm ambience,
            structured Pomodoro sessions and XP tracking help you enter — and stay in — a
            flow state.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white shadow-lg shadow-indigo-900/40 hover:bg-indigo-500 transition-colors"
            >
              Enter Focus Room →
            </Link>
            <Link
              href="/scenes"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              All Scenes
            </Link>
          </div>
          <div className="mt-8"><StudyTimer t={EN_TIMER} scene="rain" roomHref={workspaceUrl} /></div>
          <WorkspacePreview name="focus" href={workspaceUrl} alt="Focus room: rainy study corner scene with a Pomodoro timer and to-do list" label="Enter the focus room" priority />
          <EmbedThis src={workspaceUrl} creditHref="/focus-room" creditText="Focus room" />
        </div>

        {/* Benefits */}
        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">What You Get</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {BENEFITS.map(b => (
              <div key={b.title} className="flex gap-4 rounded-2xl border border-white/8 bg-white/4 p-5">
                <span className="mt-0.5 text-2xl">{b.emoji}</span>
                <div>
                  <h3 className="mb-1 font-semibold text-white">{b.title}</h3>
                  <p className="text-sm text-white/50">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-16 max-w-2xl space-y-4 leading-relaxed text-white/60">
          <h2 className="text-2xl font-bold text-white">What is an online focus room for?</h2>
          <p>
            A focus room is a place you go to do one thing. In an office it is a small room with a door. Online
            it is a tab with nothing in it that wants your attention: a still scene, one steady sound, a clock
            and the name of the task you picked.
          </p>
          <p>
            It is not a video call. Nobody can see you, and there is no camera, chat or booking. If you want
            the feeling of company, the <Link href="/study-with-me" className="text-indigo-300 hover:text-indigo-200">study with me room</Link> is closer to that.
          </p>
          <h3 className="pt-2 text-lg font-semibold text-white">Set it up in a minute</h3>
          <p>
            Write the task in the box under the timer. Choose rain if there are voices around you, or the
            fireplace if the house is too quiet. Then press Start, and put your phone somewhere you would have to
            stand up to reach. If your mind jumps to something else, write it down and go back.
          </p>
          <p>
            For long, difficult work choose 45 or 50 minutes, or use the <Link href="/deep-work-room" className="text-indigo-300 hover:text-indigo-200">deep work room</Link>. If starting is the hard part, the <Link href="/adhd-focus-room" className="text-indigo-300 hover:text-indigo-200">ADHD focus room</Link> uses shorter steps and brown noise.
          </p>
        </section>

        {/* The science */}
        <section className="mb-16 rounded-2xl border border-indigo-500/15 bg-indigo-950/10 p-8">
          <h2 className="mb-4 text-xl font-bold text-white">Make Focus a Routine</h2>
          <div className="space-y-3 text-white/60 text-sm leading-relaxed">
            <p>
              Deep work — the ability to concentrate without distraction on cognitively
              demanding tasks — is becoming both increasingly rare and increasingly valuable.
              Building a focus ritual is the first step.
            </p>
            <p>
              Keep the setup the same each time: the same scene, the same sound, the same first
              step. After a week or two, opening the room starts to feel like sitting down at
              your desk. The routine does some of the starting for you.
            </p>
            <p>
              The Pomodoro technique works because it converts overwhelming tasks into small,
              bounded units with clear end points. Each completed Pomodoro is a win — and
              LofiSpace makes that win visible with XP and streak tracking.
            </p>
          </div>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-indigo-900/40 to-violet-900/20 border border-indigo-500/20 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Start your focus session</h2>
          <p className="mb-6 text-white/55">No sign-up. No cost. Just open and work.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-indigo-600 px-10 py-3 font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Open Focus Room — Free →
          </Link>
        </div>

        <RelatedPages exclude="/focus-room" />
      </div>
    </>
  )
}
