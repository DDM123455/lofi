'use client'

import Link from 'next/link'
import { useState, type ComponentProps } from 'react'

/**
 * <Link> that prefetches only once the visitor shows intent (pointer over it, touch, or keyboard
 * focus), not as soon as it scrolls into view.
 *
 * The header and footer carry ~100 links. With the default viewport prefetch every page view sent
 * ~100 `?_rsc=` requests, and on Cloudflare each one is a Worker invocation (most of the site's
 * daily Worker calls). Navigation stays client-side; a link is fetched on hover or tap instead.
 * Pattern: node_modules/next/dist/docs/01-app/02-guides/prefetching.md, "Hover-triggered prefetch".
 */
export function IntentLink({ onMouseEnter, onTouchStart, onFocus, prefetch, ...props }: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false)
  return (
    <Link
      {...props}
      prefetch={prefetch === false ? false : active ? null : false}
      onMouseEnter={e => { setActive(true); onMouseEnter?.(e) }}
      onTouchStart={e => { setActive(true); onTouchStart?.(e) }}
      onFocus={e => { setActive(true); onFocus?.(e) }}
    />
  )
}
