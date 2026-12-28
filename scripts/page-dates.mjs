// Writes src/lib/pageDates.json: route → day its source last changed (git), for the sitemap's lastmod.
// Runs before every build (npm "prebuild"). Files with uncommitted edits count as changed today.
// Without git (or in a shallow clone) the committed JSON is kept as it is.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const OUT = 'src/lib/pageDates.json'
const ROOT = 'src/app/(main)'
const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { encoding: 'utf8', maxBuffer: 64e6 })

// Pages whose words live in a data file rather than in page.tsx.
const EXTRA = [
  [/^\/(ar|fa|tr|ja|es|th|ko|de|pt)\/(?!online-|sala-|hong-)/, l => [`src/lib/landings/${l}.ts`]],
  [/^\/[a-z]{2}\/(online-|sala-|hong-|salle-|komnata-|xianshang-|ruang-)/, () => ['src/lib/studyRoomLocales.ts']],
  [/^\/(anime|cute|aesthetic)-pomodoro-timer$|^\/study-timer$/, () => ['src/lib/landings/enPages.ts']],
  [/^\/vi\/(dong-ho-pomodoro-cute|dong-ho-dem-nguoc)$/, () => ['src/lib/landings/viPages.ts']],
  [/^\/$/, () => ['src/app/page.tsx', 'src/app/HomeContent.tsx']],
  [/^\/scenes$/, () => ['src/lib/backgrounds.ts']],
]

try {
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') throw new Error('shallow clone')
  const last = {}
  let day = ''
  for (const line of git('log', '--format=@%cs', '--name-only', '--', 'src').split('\n')) {
    if (line.startsWith('@')) day = line.slice(1)
    else if (line && !last[line]) last[line] = day
  }
  const today = new Date().toISOString().slice(0, 10)
  for (const line of git('status', '--porcelain', '-uall', '--', 'src').split('\n')) if (line) last[line.slice(3).replace(/^"|"$/g, '')] = today

  const pages = { '/': 'src/app/page.tsx' }
  const walk = (dir, route) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !/^[_[(]/.test(e.name)) walk(`${dir}/${e.name}`, `${route}/${e.name}`)
      else if (e.name === 'page.tsx' && route) pages[route] = `${dir}/page.tsx`
    }
  }
  walk(ROOT, '')
  const out = {}
  for (const [route, file] of Object.entries(pages).sort(([a], [b]) => (a < b ? -1 : 1))) {
    const files = [file, ...EXTRA.flatMap(([re, f]) => { const m = re.exec(route); return m ? f(m[1]) : [] })]
    const d = files.map(f => last[f]).filter(Boolean).sort().pop()
    if (d) out[route] = d
  }
  const json = JSON.stringify(out, null, 1) + '\n'
  if (!existsSync(OUT) || readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== json) writeFileSync(OUT, json)
  console.log(`page-dates: ${Object.keys(out).length} pages`)
} catch (e) {
  console.warn(`page-dates: kept the existing file (${e.message})`)
}
