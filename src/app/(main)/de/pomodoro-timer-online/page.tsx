import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('de', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="de" kind="pomodoro" />
}
