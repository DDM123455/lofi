import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('pt', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="pt" kind="withme" />
}
