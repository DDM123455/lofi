import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('ja', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="ja" kind="withme" />
}
