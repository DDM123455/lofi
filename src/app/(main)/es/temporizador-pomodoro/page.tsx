import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('es', 'pomodoro')

export default function Page() {
  return <LocalizedTimerPage lang="es" kind="pomodoro" />
}
