// Shapes for the localized "pomodoro timer" and "study with me" landing pages and for the
// on-page StudyTimer. One file per language sits next to this one (ja.ts, ar.ts, …).
// Server-only data: pages pass just the strings they need to the client timer.

export type LandingLang = 'ar' | 'fa' | 'tr' | 'ja' | 'es' | 'th' | 'ko' | 'de' | 'pt'
export type LandingKind = 'pomodoro' | 'withme'

/** Every label inside <StudyTimer>. Keep them short: most are buttons. */
export interface TimerStrings {
  pomodoro: string      // tab: focus/break cycles
  stopwatch: string     // tab: counts up
  countdown: string     // tab: counts down once
  focus: string
  shortBreak: string
  longBreak: string
  start: string
  pause: string
  resume: string
  reset: string
  skip: string
  stopAlarm: string
  timeUp: string
  minutes: string       // unit after a number, short: "min"
  scene: string         // label of the scene picker
  scenes: { room: string; city: string; rain: string; beach: string; cat: string }
  sounds: string        // label of the sound row
  rain: string
  cafe: string
  fire: string
  lofi: string
  volume: string
  subject: string       // label: what are you studying?
  subjectPlaceholder: string
  save: string          // stopwatch: save this session to the log
  today: string         // heading of today's log
  empty: string         // shown when nothing is logged yet
  clear: string         // clear today's log
  openRoom: string      // link to the full workspace
  fullscreen: string
}

export interface LocalLanding {
  kind: LandingKind
  /** Latin, lowercase, hyphenated, and starting with /<lang>/ */
  path: string
  /** ≤ 60 characters (≤ 32 for ja/ko), main search phrase first. No brand suffix. */
  metaTitle: string
  /** 110–155 characters (55–80 for ja/ko). */
  metaDesc: string
  crumb: string
  h1: string
  tagline: string
  intro: string
  /** 3–4 sections of real reading matter: 2–3 paragraphs each. */
  sections: { h2: string; body: string[] }[]
  stepsTitle: string
  steps: { title: string; desc: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  closing: string
  cta: string
}

export interface LandingPack {
  lang: LandingLang
  ogLocale: string
  home: string          // breadcrumb "Home"
  related: string       // heading above links to this language's other pages
  timer: TimerStrings
  pages: LocalLanding[]
}
