import { IntentLink as Link } from '@/components/layout/IntentLink'

export const AUTHOR_NAME = 'LofiSpace Team'
export const AUTHOR_TITLE = 'The people who build LofiSpace'
export const AUTHOR_URL = 'https://www.focusworkspace.app/about'

export function AuthorBio() {
  return (
    <div className="mt-12 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-192.png" alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full" />
      <div>
        <p className="text-sm font-semibold text-white">{AUTHOR_NAME}</p>
        <p className="mb-2 text-xs text-white/40">{AUTHOR_TITLE}</p>
        <p className="text-sm leading-relaxed text-white/60">
          Written by the team that builds LofiSpace, a free online study room. We write about focus, study habits,
          Pomodoro routines and background sound. LofiSpace is our own product, so keep that in mind when we
          recommend it. <Link href="/about" className="text-violet-400 hover:text-violet-300">About us →</Link>
        </p>
      </div>
    </div>
  )
}
