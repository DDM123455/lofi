import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('ar', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="ar" kind="withme" />
}
