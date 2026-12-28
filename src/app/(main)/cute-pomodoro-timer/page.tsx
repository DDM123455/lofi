import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { PomodoroCompare } from '@/components/seo/PomodoroCompare'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { CUTE_POMODORO } from '@/lib/landings/enPages'
import { EN_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(CUTE_POMODORO, 'en_US', {
  en: 'https://www.focusworkspace.app/cute-pomodoro-timer',
  vi: 'https://www.focusworkspace.app/vi/dong-ho-pomodoro-cute',
  'x-default': 'https://www.focusworkspace.app/cute-pomodoro-timer',
})

export default function CutePomodoroPage() {
  return (
    <TimerLanding page={CUTE_POMODORO} lang="en" home="Home" timer={EN_TIMER} mode="pomodoro" scene="cat">
      <div className="mt-16"><PomodoroCompare exclude="/cute-pomodoro-timer" /></div>
      <RelatedPages exclude="/cute-pomodoro-timer" title="Rooms, sounds and more timers" />
    </TimerLanding>
  )
}
