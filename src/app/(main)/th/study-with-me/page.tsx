import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('th', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="th" kind="withme" />
}
