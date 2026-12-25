// English landing page → its Vietnamese twin (same pairs as each page's `alternates.languages`).
// Used by the footer to print a real, crawlable link between the two: hreflang tags alone gave
// the /vi pages no inbound <a> links, so Google found them only through the sitemap.
// Keep in step when a new /vi page is added.
export const VI_TWINS: Record<string, string> = {
  '/online-study-room': '/vi/phong-hoc-online',
  '/adhd-focus-room': '/vi/phong-tap-trung-adhd',
  '/ambient-focus-timer': '/vi/dong-ho-tap-trung-am-thanh',
  '/ambient-sounds': '/vi/am-thanh-nen',
  '/anime-study-room': '/vi/phong-hoc-anime',
  '/brown-noise': '/vi/tieng-on-nau',
  '/coding-music': '/vi/nhac-lap-trinh',
  '/coding-room': '/vi/phong-hoc-lap-trinh',
  '/coffee-shop-sounds': '/vi/am-thanh-quan-cafe',
  '/come-home': '/vi/ve-nha',
  '/deep-work-room': '/vi/khong-gian-deep-work',
  '/fireplace-sounds': '/vi/am-thanh-lo-suoi',
  '/focus-dashboard': '/vi/gioi-thieu-bang-thong-ke',
  '/focus-music': '/vi/nhac-tap-trung',
  '/focus-room': '/vi/khong-gian-tap-trung',
  '/forest-sounds': '/vi/am-thanh-rung',
  '/good-things': '/vi/dieu-tot-van-den',
  '/lofi-music': '/vi/nhac-lofi-hoc-bai',
  '/lofi-pomodoro': '/vi/dong-ho-lofi-pomodoro',
  '/lofi-timer-for-studying': '/vi/dong-ho-lofi-hoc-bai',
  '/notion-pomodoro-widget': '/vi/widget-pomodoro-notion',
  '/notion-widget': '/vi/widget-notion',
  '/pomodoro-streak-tracker': '/vi/theo-doi-chuoi-pomodoro',
  '/pomodoro-timer': '/vi/dong-ho-pomodoro',
  '/rain-sounds': '/vi/tieng-mua-hoc-bai',
  '/study-music': '/vi/nhac-hoc-bai',
  '/study-with-me': '/vi/hoc-cung-nhau-online',
  '/thunderstorm-sounds': '/vi/am-thanh-mua-bao',
  '/virtual-study-room': '/vi/phong-hoc-ao',
  '/cute-pomodoro-timer': '/vi/dong-ho-pomodoro-cute',
  '/website-for-studying': '/vi/website-hoc-bai-mien-phi',
  '/white-noise': '/vi/am-thanh-trang-tap-trung',
}

/** Vietnamese page → its English twin. */
export const EN_TWINS: Record<string, string> = Object.fromEntries(
  Object.entries(VI_TWINS).map(([en, vi]) => [vi, en]),
)
