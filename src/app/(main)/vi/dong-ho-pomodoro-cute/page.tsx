import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { RelatedPagesVi } from '@/components/seo/RelatedPagesVi'
import { VI_CUTE } from '@/lib/landings/viPages'
import { VI_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(VI_CUTE, 'vi_VN', {
  en: 'https://www.focusworkspace.app/cute-pomodoro-timer',
  vi: 'https://www.focusworkspace.app/vi/dong-ho-pomodoro-cute',
  'x-default': 'https://www.focusworkspace.app/cute-pomodoro-timer',
})

export default function DongHoPomodoroCutePage() {
  return (
    <TimerLanding page={VI_CUTE} lang="vi" home="Trang chủ" timer={VI_TIMER} mode="pomodoro" scene="cat">
      <RelatedPagesVi current="/vi/dong-ho-pomodoro-cute" />
    </TimerLanding>
  )
}
