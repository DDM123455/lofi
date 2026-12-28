import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('ar', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="ar" kind="pomodoro" />
}
