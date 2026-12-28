import { IntentLink as Link } from '@/components/layout/IntentLink'

interface RelatedPage {
  href: string
  title: string
  description: string
  emoji: string
}

const ALL_STUDY_ROOMS: RelatedPage[] = [
  { href: '/online-study-room',    emoji: '📚', title: 'Online Study Room',    description: 'Virtual study space with lofi & Pomodoro' },
  { href: '/anime-study-room',     emoji: '🌸', title: 'Anime Study Room',     description: 'Japanese aesthetic + rain + lofi beats' },
  { href: '/coding-room',          emoji: '💻', title: 'Coding Room',          description: 'Synthwave, dark UI & city rain ambience' },
  { href: '/focus-room',           emoji: '🎯', title: 'Focus Room',           description: 'Deep work preset, minimal distractions' },
  { href: '/deep-work-room',       emoji: '🧠', title: 'Deep Work Room',       description: 'Flow state environment for hard problems' },
  { href: '/adhd-focus-room',      emoji: '⚡', title: 'ADHD Focus Room',      description: 'Structured focus for ADHD & neurodivergent' },
  { href: '/virtual-study-room',   emoji: '🖥️', title: 'Virtual Study Room',   description: 'Choose and share a study room setup' },
  { href: '/coffee-shop-sounds',   emoji: '☕', title: 'Coffee Shop Sounds',   description: 'Café ambience for focus & relaxation' },
  { href: '/study-music',          emoji: '🎵', title: 'Study Music',          description: 'Background music for studying & focus' },
  { href: '/coding-music',         emoji: '🎧', title: 'Coding Music',         description: 'Lofi & synthwave for coding sessions' },
  { href: '/thunderstorm-sounds',  emoji: '⛈️', title: 'Thunderstorm Sounds', description: 'Rain & thunder for deep focus' },
  { href: '/forest-sounds',        emoji: '🌿', title: 'Forest Sounds',        description: 'Nature sounds for calm & clarity' },
  { href: '/fireplace-sounds',     emoji: '🔥', title: 'Fireplace Sounds',     description: 'Warm crackling fire for cozy study' },
  { href: '/website-for-studying', emoji: '🌐', title: 'Website for Studying', description: 'Best free online study tool' },
  { href: '/pomodoro-timer',       emoji: '⏱️', title: 'Pomodoro Timer',       description: 'Free online Pomodoro with XP & streaks' },
  { href: '/lofi-music',           emoji: '🎶', title: 'Lofi Music',           description: 'Chill lofi beats to study & relax' },
  { href: '/rain-sounds',          emoji: '🌧️', title: 'Rain Sounds',          description: 'Rain ambience for deep focus & sleep' },
  { href: '/white-noise',          emoji: '⚪', title: 'White Noise',          description: 'Pure white noise for concentration' },
  { href: '/brown-noise',          emoji: '🟤', title: 'Brown Noise',          description: 'Deep brown noise for calm focus' },
  { href: '/ambient-sounds',       emoji: '🎐', title: 'Ambient Sounds',       description: 'Layered ambient mixes for any mood' },
  { href: '/focus-music',          emoji: '🎹', title: 'Focus Music',          description: 'Instrumental music to boost concentration' },
  { href: '/study-with-me',        emoji: '👥', title: 'Study With Me',        description: 'Virtual co-studying, no video needed' },
  { href: '/notion-widget',        emoji: '📝', title: 'Notion Widget',        description: 'Embed a live lofi widget in Notion' },
  { href: '/dashboard',            emoji: '📊', title: 'Focus Dashboard',      description: 'Streak, weekly chart & 90-day heatmap' },
  { href: '/focus-dashboard',      emoji: '📈', title: 'About the Dashboard',  description: 'See what the focus dashboard tracks' },
  { href: '/lofi-pomodoro',        emoji: '🎧', title: 'Lofi Pomodoro',        description: 'Pomodoro timer with lofi music built in' },
  { href: '/pomodoro-streak-tracker', emoji: '🔥', title: 'Streak Tracker',    description: 'Track your daily Pomodoro streak' },
  { href: '/notion-pomodoro-widget', emoji: '📝', title: 'Notion Pomodoro Widget', description: 'A real timer embedded in Notion' },
  { href: '/lofi-timer-for-studying', emoji: '📚', title: 'Lofi Study Timer',  description: 'Study timer with task-linked Pomodoros' },
  { href: '/ambient-focus-timer',  emoji: '🌿', title: 'Ambient Focus Timer',  description: 'Layered ambient sound + Pomodoro' },
  { href: '/anime-pomodoro-timer', emoji: '🏮', title: 'Anime Pomodoro Timer', description: '25/5 cycles over anime scenes' },
  { href: '/cute-pomodoro-timer',  emoji: '🐱', title: 'Cute Pomodoro Timer',  description: 'With a cat that naps on your breaks' },
  { href: '/aesthetic-pomodoro-timer', emoji: '🕯️', title: 'Aesthetic Pomodoro Timer', description: 'Full-screen timer for your desk' },
  { href: '/study-timer',          emoji: '✏️', title: 'Study Timer',          description: 'Stopwatch and log for each subject' },
  { href: '/timers',               emoji: '⏲️', title: 'Online Timers',        description: 'Countdown timers from 1 minute to 2 hours' },
]

// Every page used to end with all 35 links, the same block of text on 30 pages. Now each page gets
// its closest neighbours plus a few from the other groups. Both picks walk round the lists, so
// every page here still receives links from several others.
const GROUP: Record<string, number> = {
  '/online-study-room': 0, '/anime-study-room': 0, '/coding-room': 0, '/focus-room': 0, '/deep-work-room': 0,
  '/adhd-focus-room': 0, '/virtual-study-room': 0, '/study-with-me': 0, '/website-for-studying': 0,
  '/coffee-shop-sounds': 1, '/study-music': 1, '/coding-music': 1, '/thunderstorm-sounds': 1, '/forest-sounds': 1,
  '/fireplace-sounds': 1, '/lofi-music': 1, '/rain-sounds': 1, '/white-noise': 1, '/brown-noise': 1,
  '/ambient-sounds': 1, '/focus-music': 1,
}
const TOOLS = 2 // timers, Notion widgets and progress pages: everything not listed above
const groupOf = (href: string) => GROUP[href] ?? TOOLS
const take = <T,>(list: T[], start: number, n: number) =>
  Array.from({ length: Math.min(n, list.length) }, (_, i) => list[(start + i) % list.length])

export function relatedFor(current?: string): RelatedPage[] {
  const at = Math.max(0, ALL_STUDY_ROOMS.findIndex(p => p.href === current))
  const mine = groupOf(current ?? '/online-study-room')
  const same = ALL_STUDY_ROOMS.filter(p => groupOf(p.href) === mine)
  const others = ALL_STUDY_ROOMS.filter(p => groupOf(p.href) !== mine)
  const pos = same.findIndex(p => p.href === current)
  return [...take(same.filter(p => p.href !== current), Math.max(0, pos), 5), ...take(others, at * 3, 3)]
}

interface Props {
  exclude?: string      // href to exclude (the current page)
  title?: string
}

export function RelatedPages({ exclude, title = 'Keep exploring' }: Props) {
  const pages = relatedFor(exclude)

  return (
    <section className="mt-16 border-t border-white/5 pt-12">
      <h2 className="mb-6 text-center text-xl font-bold text-white">{title}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {pages.map(p => (
          <Link
            key={p.href}
            href={p.href}
            className="group flex flex-col gap-1 rounded-xl border border-white/8 bg-white/4 p-4 transition-all hover:border-violet-500/40 hover:bg-white/8"
          >
            <span className="text-2xl">{p.emoji}</span>
            <span className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
              {p.title}
            </span>
            <span className="text-xs text-white/40 leading-snug">{p.description}</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
        <Link href="/scenes" className="text-white/40 hover:text-violet-300 transition-colors">
          → All Scenes Gallery
        </Link>
        <span className="text-white/20">·</span>
        <Link href="/blog" className="text-white/40 hover:text-violet-300 transition-colors">
          → Productivity Blog
        </Link>
        <span className="text-white/20">·</span>
        <Link href="/workspace" className="text-white/40 hover:text-violet-300 transition-colors">
          → Open Workspace
        </Link>
      </div>
    </section>
  )
}
