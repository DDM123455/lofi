import { IntentLink as Link } from '@/components/layout/IntentLink'
import { siblingsOf } from '@/lib/landings'
import { LANG_NAMES } from '@/lib/langNames'

/**
 * Links inside the page body: first this language's other pages, then the same page in other
 * languages. The localized pages used to have only footer links pointing at them.
 */
export function LocalizedLinks({ lang, path, heading, cluster }: {
  lang: string
  path: string
  heading?: string
  /** hreflang map of the current page (absolute URLs). */
  cluster: Record<string, string>
}) {
  const pages = siblingsOf(lang, path)
  const others = Object.entries(cluster).filter(([l]) => l !== lang && l !== 'x-default')
  return (
    <nav className="mt-14 border-t border-white/10 pt-8" aria-label={heading ?? 'Languages'}>
      {pages.length > 0 && (
        <>
          {heading && <h2 className="mb-4 text-center text-lg font-semibold text-white">{heading}</h2>}
          <ul className="mb-8 grid gap-3 sm:grid-cols-2">
            {pages.map(p => (
              <li key={p.href}>
                <Link href={p.href} className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-violet-400/40 hover:bg-white/[0.06]">
                  <span className="block font-medium text-white/90">{p.label}</span>
                  <span className="mt-1 block text-sm text-white/55">{p.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-white/50">
        {others.map(([l, url]) => (
          <li key={l}><Link href={new URL(url).pathname} hrefLang={l} lang={l} className="underline-offset-4 hover:text-white hover:underline">{LANG_NAMES[l] ?? l}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
