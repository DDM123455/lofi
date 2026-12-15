/**
 * The HTML people paste into their own site. The credit line sits *outside* the iframe on
 * purpose: a link inside the frame belongs to our document, so it never counts as a link from
 * the page that embeds us. One visible, followed line under the player is the whole ask.
 */
export const SITE = 'https://www.focusworkspace.app'

export function embedHtml(src: string, credit: { href: string; text: string }, size = { w: 400, h: 300 }) {
  const url = src.startsWith('http') ? src : `${SITE}${src}`
  const href = credit.href.startsWith('http') ? credit.href : `${SITE}${credit.href}`
  return (
    `<iframe src="${url.replaceAll('&', '&amp;')}" width="${size.w}" height="${size.h}" style="border:0;border-radius:12px" allow="autoplay" loading="lazy" title="LofiSpace ${credit.text}"></iframe>\n` +
    `<p style="margin:6px 0 0;font:12px/1.4 system-ui,sans-serif;opacity:.75"><a href="${href}">${credit.text}</a> by LofiSpace</p>`
  )
}
