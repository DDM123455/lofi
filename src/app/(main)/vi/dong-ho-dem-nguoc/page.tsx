import { TimerLanding, timerLandingMetadata } from '@/components/seo/TimerLanding'
import { RelatedPagesVi } from '@/components/seo/RelatedPagesVi'
import { VI_COUNTDOWN } from '@/lib/landings/viPages'
import { VI_TIMER } from '@/lib/landings/en'

export const metadata = timerLandingMetadata(VI_COUNTDOWN, 'vi_VN')

export default function DongHoDemNguocPage() {
  return (
    <TimerLanding page={VI_COUNTDOWN} lang="vi" home="Trang chủ" timer={VI_TIMER} mode="countdown" scene="beach" countdown={60}>
      <RelatedPagesVi current="/vi/dong-ho-dem-nguoc" />
    </TimerLanding>
  )
}
