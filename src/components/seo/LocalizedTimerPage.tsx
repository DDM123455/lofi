import { TimerLanding, timerLandingMetadata } from './TimerLanding'
import { LocalizedLinks } from './LocalizedLinks'
import { LangHtml } from './LangHtml'
import { LANDING_HREFLANG, landingOf } from '@/lib/landings'
import type { LandingKind, LandingLang } from '@/lib/landings/types'

export function localizedTimerMetadata(lang: LandingLang, kind: LandingKind) {
  const { pack, page } = landingOf(lang, kind)
  return timerLandingMetadata(page, pack.ogLocale, LANDING_HREFLANG[kind])
}

export function LocalizedTimerPage({ lang, kind }: { lang: LandingLang; kind: LandingKind }) {
  const { pack, page } = landingOf(lang, kind)
  return (
    <>
      <LangHtml lang={lang} />
      <TimerLanding page={page} lang={lang} home={pack.home} timer={pack.timer} scene={kind === 'pomodoro' ? 'city' : 'cat'}>
        <LocalizedLinks lang={lang} path={page.path} heading={pack.related} cluster={LANDING_HREFLANG[kind]} />
      </TimerLanding>
    </>
  )
}
