import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('fa', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="fa" kind="withme" />
}
