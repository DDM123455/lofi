import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { LocalizedLinks } from '@/components/seo/LocalizedLinks'
import { STUDY_ROOM_HREFLANG } from '@/lib/studyRoomLocales'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { WorkspacePreview } from '@/components/seo/WorkspacePreview'
import { EmbedThis } from '@/components/seo/EmbedThis'
import { SceneRooms, type SceneRoom } from '@/components/seo/SceneRooms'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Study Room Online: Free Aesthetic Lofi Room, No Sign-Up' },
  description:
    'Free online study room with aesthetic scenes, lofi music, rain and café sounds, a Pomodoro timer and to-do list. One click, no account — study on any device.',
  keywords: [
    'online study room', 'virtual study room', 'study with me online', 'lofi study room',
    'free study room', 'online focus room', 'pomodoro study room', 'study music online',
  ],
  openGraph: {
    title: 'Study Room Online — Free Aesthetic Lofi Study Room | LofiSpace',
    description: 'Virtual study space with lofi music, ambient sounds and productivity tools. No sign-up.',
    type: 'website',
    url: 'https://www.focusworkspace.app/online-study-room',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Room Online — Free Aesthetic Lofi Study Room | LofiSpace',
    description: 'Virtual study space with lofi music, ambient sounds and productivity tools.',
  },
  alternates: {
    canonical: 'https://www.focusworkspace.app/online-study-room',
    languages: STUDY_ROOM_HREFLANG,
  },
}

const FAQ = [
  {
    q: 'Is anyone else in the study room?',
    a: 'No. This is a room for one: no camera, no chat, no strangers. If you want company, send the room link to a friend. You both open the same scene and sounds, and each of you runs your own timer.',
  },
  {
    q: 'What happens to my timer and to-do list when I close the tab?',
    a: 'Your tasks, streak and saved rooms stay in this browser on this device. Nothing is sent to an account, because there isn’t one. If you clear your browser data, they are cleared too.',
  },
  {
    q: 'Can I keep a room I like?',
    a: 'Yes. Save up to six rooms inside the workspace, each with its own scene, music and sound levels. You can also bookmark the link: the whole setup is stored in the address.',
  },
  {
    q: 'Does it work on a school Chromebook or a phone?',
    a: 'It runs in a normal browser tab, so there is nothing to install. The music comes from YouTube, which some schools block. The rain, café and fireplace sounds are made by the page and still play.',
  },
  {
    q: 'Do I have to pay at some point?',
    a: 'No. Every scene, sound and timer setting is free, and there is no trial that runs out.',
  },
]

const ROOMS: SceneRoom[] = [
  { bg: 'study-nook', name: 'The desk by the window', mix: 'ls=lofi1&lv=45&at=rain:35', desc: 'Open notebook, warm lamp, a stack of books. The calmest room here and a good first pick for homework or revision.' },
  { bg: 'street-scene', name: 'The café street', mix: 'ls=lofi4&lv=50&at=cafe:45', desc: 'People at tables under green trees, with café murmur underneath. For the days when studying at home feels too quiet.' },
  { bg: 'balcony-twilight', name: 'The evening balcony', mix: 'ls=lofi1&lv=50&at=city:20,wind:15', desc: 'String lights, plants and a purple skyline. It suits the last hour of the day, when you only have reading left.' },
  { bg: 'cabin-winter', name: 'The cabin in the snow', mix: 'ls=lofi1&lv=40&at=fire:50,wind:20', desc: 'A lit window by a frozen river and a crackling fire. Dark enough for late nights.' },
]

export default function OnlineStudyRoomPage() {
  const workspaceUrl = '/workspace?pom=1&clk=1&note=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Online Study Room', url: 'https://www.focusworkspace.app/online-study-room' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Online Study Room"
        description="Free virtual study room with lofi music, ambient sounds, Pomodoro timer and productivity tools."
        url="https://www.focusworkspace.app/online-study-room"
        keywords={['online study room', 'virtual study room', 'lofi study', 'pomodoro timer']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Online Study Room', url: 'https://www.focusworkspace.app/online-study-room' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-violet-900/30 px-4 py-1 text-sm text-violet-300 ring-1 ring-violet-500/20">
            📚 Free · No sign-up · Works on any device
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Your Free{' '}
            <span className="text-violet-400">Online Study Room</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Choose a cosy room, press play and study. The scene, soft lofi, rain or café sounds and a
            timer are already there, and nobody asks for your camera or your email.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-violet-600 px-8 py-3 font-semibold text-white shadow-lg shadow-violet-900/40 hover:bg-violet-500 transition-colors"
            >
              Open Study Room →
            </Link>
            <Link
              href="/scenes"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Browse Scenes
            </Link>
          </div>
          <LandingSoundBar />
          <WorkspacePreview name="study-room" href={workspaceUrl} alt="Online study room with a café street scene, Pomodoro timer, to-do list and lofi music controls" label="Open the study room" priority />
          <EmbedThis src={workspaceUrl} creditHref="/online-study-room" creditText="Online study room" />
        </div>

        <SceneRooms
          title="Pick a place to study"
          intro="Four rooms people can settle into straight away. Each one opens with its scene, sounds and a 25-minute timer already set, and you can change any of it."
          rooms={ROOMS}
        />

        <section className="mx-auto mb-16 max-w-2xl space-y-4 leading-relaxed text-white/60">
          <h2 className="text-2xl font-bold text-white">What an hour in here looks like</h2>
          <p>
            Open a room and write one line in the to-do list. Make it something you can finish: “problem set 3,
            questions 1 to 6” beats “maths”. Turn the music down until you stop noticing it, then press Start.
          </p>
          <p>
            Twenty-five minutes later the timer rings. Tick the task off, stand up, leave the screen for five
            minutes. The second round is usually easier, because the room is already set up and you know what
            comes next. Two rounds and a break fill the hour.
          </p>
          <p>
            Come back tomorrow and open the same room. Using one scene for one kind of work is a simple habit,
            and it saves you ten minutes of choosing a playlist.
          </p>
        </section>

        <section className="mx-auto mb-16 max-w-2xl space-y-4 leading-relaxed text-white/60">
          <h2 className="text-2xl font-bold text-white">A quiet room, a video room or a stream?</h2>
          <p>
            “Online study room” can mean three different things. <strong className="text-white">Video rooms</strong> such
            as StudyStream or Study Together put you on camera with other students. They are good when you need
            someone to notice that you left. <strong className="text-white">Lofi streams</strong> on YouTube give you music
            and a picture, and nothing to set.
          </p>
          <p>
            This one is the third kind: a <strong className="text-white">quiet room of your own</strong>, with a timer, a
            task list and sounds you can adjust. Choose it if a camera makes you tense, if you share a room and
            can’t talk, or if you just want to start within ten seconds. We compare the options, including the
            ones we didn’t build, in <Link href="/blog/best-free-online-study-rooms-2026" className="text-violet-300 hover:text-violet-200">10 free online study rooms</Link>.
          </p>
          <p>
            Want a stronger theme? There is an <Link href="/anime-study-room" className="text-violet-300 hover:text-violet-200">anime study room</Link>, and
            the <Link href="/virtual-study-room" className="text-violet-300 hover:text-violet-200">virtual study room</Link> page shows how to build one and share it with a class.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-violet-900/40 to-violet-800/20 border border-violet-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Ready to focus?</h2>
          <p className="mb-6 text-white/55">
            One tab, no account, no download: your study room is ready whenever you are.
          </p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-violet-600 px-10 py-3 font-semibold text-white hover:bg-violet-500 transition-colors shadow-lg shadow-violet-900/30"
          >
            Open Study Room — Free →
          </Link>
        </div>

        <RelatedPages exclude="/online-study-room" />
        <LocalizedLinks lang="en" path="/online-study-room" cluster={STUDY_ROOM_HREFLANG} />
      </div>
    </>
  )
}
