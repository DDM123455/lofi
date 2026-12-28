'use client'

import { useState } from 'react'
import { IntentLink as Link } from '@/components/layout/IntentLink'
import { SITE, embedHtml } from '@/lib/embedCode'

/**
 * "Put this room in Notion / on your site", under a landing page's hero. Collapsed by default so
 * it never competes with the main call to action. The HTML version carries a followed credit
 * link back to `creditHref` (the page it was copied from), which is how embeds become links.
 */
export function EmbedThis({ src, creditHref, creditText, heading = 'Embed this room in Notion or on your site' }: {
  /** Workspace path with its settings, e.g. /workspace?pom=1&ls=lofi1 */
  src: string
  creditHref: string
  creditText: string
  heading?: string
}) {
  const url = `${SITE}${src}`
  const html = embedHtml(src, { href: creditHref, text: creditText })
  const [msg, setMsg] = useState('')

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); setMsg(done) } catch { setMsg('Clipboard unavailable: select the text and copy it.') }
  }

  return (
    <details className="group mx-auto mt-6 max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm text-white/65" data-embed-this>
      <summary className="cursor-pointer list-none py-1 text-center font-semibold text-white/80 hover:text-white">
        <span aria-hidden className="mr-1.5">⧉</span>{heading}
        <span aria-hidden className="ml-1.5 inline-block transition group-open:rotate-180">▾</span>
      </summary>
      <div className="mt-3 space-y-4">
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-white/45">Notion</p>
          <div className="flex gap-2">
            <input readOnly value={url} aria-label="Notion embed URL" onFocus={e => e.currentTarget.select()} className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0a0912] px-3 py-2 text-xs text-violet-200" />
            <button type="button" onClick={() => copy(url, 'Link copied. In Notion type /embed and paste it.')} className="shrink-0 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500">Copy link</button>
          </div>
          <p className="mt-1.5 text-xs text-white/45">In Notion, type <code>/embed</code>, choose Embed and paste the link.</p>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-white/45">Website or blog (HTML)</p>
          <textarea readOnly rows={4} value={html} aria-label="HTML embed code" onFocus={e => e.currentTarget.select()} className="w-full rounded-lg border border-white/10 bg-[#0a0912] p-3 font-mono text-[11px] leading-relaxed text-violet-200" />
          <button type="button" onClick={() => copy(html, 'HTML copied.')} className="mt-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10">Copy HTML</button>
        </div>
        <p className="text-xs text-white/45">
          Want another scene, colour or timer length? <Link href="/notion-widget" className="text-violet-300 hover:text-violet-200">Customize the widget</Link>.
        </p>
        <p role="status" className="min-h-4 text-xs text-violet-200">{msg}</p>
      </div>
    </details>
  )
}
