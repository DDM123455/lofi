import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('pt', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="pt" kind="pomodoro" />
}
