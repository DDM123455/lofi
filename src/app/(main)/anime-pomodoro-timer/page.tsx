import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { PomodoroCompare } from '@/components/seo/PomodoroCompare'
import { RelatedPages } from '@/components/seo/RelatedPages'
import { ANIME_POMODORO } from '@/lib/landings/enPages'
import { EN_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(ANIME_POMODORO, 'en_US')

export default function AnimePomodoroPage() {
  return (
    <TimerLanding page={ANIME_POMODORO} lang="en" home="Home" timer={EN_TIMER} mode="pomodoro" scene="city">
      <div className="mt-16"><PomodoroCompare exclude="/anime-pomodoro-timer" /></div>
      <RelatedPages exclude="/anime-pomodoro-timer" title="Rooms, sounds and more timers" />
    </TimerLanding>
  )
}
