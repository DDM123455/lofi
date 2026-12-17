// Copies build-time route outputs into the static assets folder, so Cloudflare serves them
// straight from Workers Static Assets instead of invoking the Worker (asset requests are free
// and don't count toward the daily Worker request limit).
//
// Only routes that are fully prerendered at build time, with a file extension that gives the
// right Content-Type: robots.txt, sitemap.xml, llms.txt, icon.png, apple-icon.png. Their
// Cache-Control comes from public/_headers. If a file is missing (a Next.js output change),
// the copy is skipped and the Worker keeps serving that route as before.
//
// Runs after `opennextjs-cloudflare build` (see package.json cf:* scripts).
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const APP = join('.next', 'server', 'app')
const ASSETS = join('.open-next', 'assets')
const ROUTES = ['robots.txt', 'sitemap.xml', 'llms.txt', 'icon.png', 'apple-icon.png']

if (!existsSync(ASSETS)) {
  console.error(`static-routes: ${ASSETS} not found; run opennextjs-cloudflare build first`)
  process.exit(1)
}
let copied = 0
for (const route of ROUTES) {
  const src = join(APP, `${route}.body`)
  if (!existsSync(src)) { console.warn(`static-routes: skip ${route} (no ${src}); the Worker serves it`); continue }
  const dest = join(ASSETS, route)
  mkdirSync(dirname(dest), { recursive: true })
  copyFileSync(src, dest)
  copied++
}
console.log(`static-routes: ${copied}/${ROUTES.length} routes copied to static assets`)
