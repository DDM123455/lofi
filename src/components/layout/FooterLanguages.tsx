import { IntentLink as Link } from '@/components/layout/IntentLink'
import { STUDY_ROOM_LOCALES } from '@/lib/studyRoomLocales'
import { LANG_NAMES } from '@/lib/langNames'
import { FooterTwin } from './FooterTwin'

const cls = 'hover:text-white/70 transition-colors'

/**
 * Real <a> links to every language version. The header switcher is a <select>, which crawlers
 * can't follow, so before this the localized pages had no inbound links at all.
 * Server component on purpose: the big localized copy in studyRoomLocales stays off the client.
 */
export function FooterLanguages() {
  return (
    <nav aria-label="Languages" className="mb-6 border-t border-white/5 pt-6 text-xs text-white/30">
      <FooterTwin />
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        <li><Link href="/online-study-room" hrefLang="en" lang="en" className={cls}>English</Link></li>
        <li><Link href="/vi/phong-hoc-online" hrefLang="vi" lang="vi" className={cls}>Tiếng Việt</Link></li>
        {STUDY_ROOM_LOCALES.map(l => (
          <li key={l.lang}>
            <Link href={l.path} hrefLang={l.lang} lang={l.lang} className={cls}>{LANG_NAMES[l.lang]}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
