import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('th', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="th" kind="pomodoro" />
}
