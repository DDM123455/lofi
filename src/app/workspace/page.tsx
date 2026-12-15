import { Suspense } from 'react'
import type { Metadata } from 'next'
import { EmbedClient } from '@/app/embed/EmbedClient'
import { BootBackdrop } from '@/components/workspace/BootBackdrop'

export const metadata: Metadata = {
  title: 'Focus Workspace — Lofi Music, Pomodoro & Ambient Sounds',
  description:
    'Your all-in-one online focus workspace. Lofi music, ambient sounds mixer, Pomodoro timer, to-do list, XP system and animated backgrounds — free forever.',
  keywords: [
    'focus workspace', 'online study room', 'lofi music player', 'pomodoro timer online',
    'ambient sounds', 'study with me', 'productivity workspace',
  ],
  openGraph: {
    title: 'LofiSpace — Free Online Focus Workspace',
    description: 'Lofi music + ambient sounds + Pomodoro timer + to-do list. Study smarter.',
    type: 'website',
    url: 'https://www.focusworkspace.app/workspace',
    // A page-level openGraph replaces the root one, image included. worker.ts swaps this for
    // the scene's poster when a shared link names a preset scene.
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LofiSpace — Free Online Focus Workspace',
    description: 'Lofi music + ambient sounds + Pomodoro timer + to-do list. Study smarter.',
    images: ['/opengraph-image'],
  },
  robots: { index: false }, // app itself; SEO value lives on landing pages
}

export default function WorkspacePage() {
  return (
    <Suspense fallback={<BootBackdrop />}>
      <EmbedClient />
    </Suspense>
  )
}
