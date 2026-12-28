import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('fa', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="fa" kind="pomodoro" />
}
