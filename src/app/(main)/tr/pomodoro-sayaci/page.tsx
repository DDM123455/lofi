import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('tr', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="tr" kind="pomodoro" />
}
