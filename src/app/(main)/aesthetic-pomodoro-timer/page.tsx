import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { PomodoroCompare } from '@/components/seo/PomodoroCompare'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { AESTHETIC_POMODORO } from '@/lib/landings/enPages'
import { EN_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(AESTHETIC_POMODORO, 'en_US')

export default function AestheticPomodoroPage() {
  return (
    <TimerLanding page={AESTHETIC_POMODORO} lang="en" home="Home" timer={EN_TIMER} mode="pomodoro" scene="rain">
      <div className="mt-16"><PomodoroCompare exclude="/aesthetic-pomodoro-timer" /></div>
      <RelatedPages exclude="/aesthetic-pomodoro-timer" title="Rooms, sounds and more timers" />
    </TimerLanding>
  )
}
