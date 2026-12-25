import { LocalizedTimerPage, localizedTimerMetadata } from '@/components/seo/LocalizedTimerPage'

export const metadata = localizedTimerMetadata('de', 'withme')

export default function Page() {
  return <LocalizedTimerPage lang="de" kind="withme" />
}
