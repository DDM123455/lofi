import { STUDY_ROOM_LOCALES, SITE_URL, type StudyRoomLocale } from '@/lib/studyRoomLocales'
import type { LandingKind, LandingLang, LandingPack } from './types'
import ar from './ar'
import de from './de'
import es from './es'
import fa from './fa'
import ja from './ja'
import ko from './ko'
import pt from './pt'
import th from './th'
import tr from './tr'

export const LANDING_PACKS: LandingPack[] = [es, pt, de, ja, ko, th, tr, ar, fa]
export const packOf = (lang: string) => LANDING_PACKS.find(p => p.lang === lang)

export function landingOf(lang: LandingLang, kind: LandingKind) {
  const pack = packOf(lang)!
  return { pack, page: pack.pages.find(p => p.kind === kind)! }
}

/** One hreflang cluster per kind: the English and Vietnamese pages plus every localized one. */
function cluster(kind: LandingKind, en: string, vi: string): Record<string, string> {
  return {
    en: SITE_URL + en,
    vi: SITE_URL + vi,
    ...Object.fromEntries(LANDING_PACKS.map(p => [p.lang, SITE_URL + p.pages.find(x => x.kind === kind)!.path])),
    'x-default': SITE_URL + en,
  }
}
export const LANDING_HREFLANG: Record<LandingKind, Record<string, string>> = {
  pomodoro: cluster('pomodoro', '/pomodoro-timer', '/vi/dong-ho-pomodoro'),
  withme: cluster('withme', '/study-with-me', '/vi/hoc-cung-nhau-online'),
}

/** The other pages in the same language, for the visible links between them. */
export function siblingsOf(lang: string, except: string): { href: string; label: string; desc: string }[] {
  const room: StudyRoomLocale | undefined = STUDY_ROOM_LOCALES.find(l => l.lang === lang)
  return [
    ...(room ? [{ href: room.path, label: room.h1, desc: room.tagline }] : []),
    ...(packOf(lang)?.pages.map(p => ({ href: p.path, label: p.h1, desc: p.tagline })) ?? []),
  ].filter(x => x.href !== except)
}
