'use client'

import { IntentLink as Link } from '@/components/layout/IntentLink'
import { usePathname } from 'next/navigation'
import { EN_TWINS, VI_TWINS } from '@/lib/viTwins'

const cls = 'text-white/50 underline underline-offset-4 hover:text-white/80'

/** "This page in Tiếng Việt / English": a crawlable link to the current page's own twin. */
export function FooterTwin() {
  const path = usePathname() || '/'
  const vi = VI_TWINS[path]
  const en = EN_TWINS[path]
  if (!vi && !en) return null
  return (
    <p className="mb-3">
      {vi
        ? <>Trang này bằng <Link href={vi} hrefLang="vi" lang="vi" className={cls}>Tiếng Việt</Link></>
        : <>This page in <Link href={en} hrefLang="en" lang="en" className={cls}>English</Link></>}
    </p>
  )
}
