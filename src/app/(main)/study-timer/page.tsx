import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { PomodoroCompare } from '@/components/seo/PomodoroCompare'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { STUDY_TIMER } from '@/lib/landings/enPages'
import { EN_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(STUDY_TIMER, 'en_US')

export default function StudyTimerPage() {
  return (
    <TimerLanding page={STUDY_TIMER} lang="en" home="Home" timer={EN_TIMER} mode="stopwatch" scene="room">
      <div className="mt-16"><PomodoroCompare exclude="/study-timer" /></div>
      <RelatedPages exclude="/study-timer" title="Rooms, sounds and more timers" />
    </TimerLanding>
  )
}
