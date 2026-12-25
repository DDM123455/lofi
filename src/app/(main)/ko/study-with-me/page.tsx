import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('ko', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="ko" kind="withme" />
}
