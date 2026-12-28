import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { StudyTimer, type StudyMode, type StudyScene } from '@/components/timer/StudyTimer'
import type { LocalLanding, TimerStrings } from '@/lib/landings/types'
import { SITE_URL } from '@/lib/studyRoomLocales'

type Page = Omit<LocalLanding, 'kind'>

export function timerLandingMetadata(p: Page, ogLocale: string, languages?: Record<string, string>): Metadata {
  const url = `${SITE_URL}${p.path}`
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDesc,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: { title: p.metaTitle, description: p.metaDesc, url, type: 'website', locale: ogLocale, siteName: 'LofiSpace', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title: p.metaTitle, description: p.metaDesc, images: ['/opengraph-image'] },
  }
}

/** A landing page whose hero is the working timer. Used by the English, Vietnamese and localized timer pages. */
export function TimerLanding({ page: p, lang, home, timer, mode, scene, countdown, children }: {
  page: Page
  lang: string
  /** Breadcrumb label for the homepage. */
  home: string
  timer: TimerStrings
  mode?: StudyMode
  scene?: StudyScene
  countdown?: number
  /** Related links, under the closing call to action. */
  children?: ReactNode
}) {
  const url = `${SITE_URL}${p.path}`
  const crumbs = [{ name: home, url: SITE_URL }, { name: p.crumb, url }]
  const room = `/workspace?pom=1&clk=1&lang=${lang}`
  return (
    <div lang={lang} dir={lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr'}>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={p.faq} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication', name: p.h1, description: p.metaDesc, url, inLanguage: lang,
        applicationCategory: 'EducationalApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <div className="mx-auto max-w-4xl px-4 py-10">
        <Breadcrumb items={crumbs} />
        <section className="mb-16 text-center">
          <h1 className="text-balance text-3xl font-bold leading-tight text-white sm:text-5xl">{p.h1}</h1>
          <p className="mx-auto mb-7 mt-3 max-w-2xl text-balance text-lg text-violet-200/75">{p.tagline}</p>
          <StudyTimer t={timer} mode={mode} scene={scene} countdown={countdown} roomHref={room} />
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/65">{p.intro}</p>
        </section>

        <div className="mx-auto max-w-2xl">
          {p.sections.map(s => (
            <section key={s.h2} className="mb-12">
              <h2 className="mb-4 text-balance text-2xl font-semibold text-white">{s.h2}</h2>
              {s.body.map((b, i) => <p key={i} className="mb-4 leading-relaxed text-white/65">{b}</p>)}
            </section>
          ))}
        </div>

        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-semibold text-white">{p.stepsTitle}</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {p.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-violet-500/20 text-sm font-semibold text-violet-200">{i + 1}</span>
                <h3 className="mb-1 font-medium text-white/90">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto mb-14 max-w-2xl">
          <h2 className="mb-6 text-2xl font-semibold text-white">{p.faqTitle}</h2>
          <div className="space-y-3">
            {p.faq.map(f => (
              <details key={f.q} className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <summary className="cursor-pointer font-medium text-white/85">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="text-center">
          <p className="mb-5 text-lg text-white/70">{p.closing}</p>
          <a href={room} className="inline-block rounded-full bg-violet-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-violet-500">{p.cta}</a>
        </section>
        {children}
      </div>
    </div>
  )
}
