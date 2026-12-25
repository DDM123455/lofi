import { IntentLink as Link } from '@/components/layout/IntentLink'

/**
 * A real screenshot of the workspace at the top of a landing page, linking into the same room.
 * People searching "study room online" want to see the room before they click; a text-only hero
 * doesn't show them. Images live in /public/previews (1600px + 800px WebP, 16:10).
 */
export function WorkspacePreview({
  name,
  href,
  alt,
  label = 'Open this room',
  priority = false,
}: {
  name: 'study-room' | 'anime' | 'coding' | 'focus' | 'deep-work'
  href: string
  alt: string
  label?: string
  priority?: boolean
}) {
  return (
    <Link
      href={href}
      className="group relative mx-auto mt-10 block max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-violet-950/50"
    >
      {/* Plain <img>: images are served unoptimized on Cloudflare, so srcSet does the sizing. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/previews/${name}.webp`}
        srcSet={`/previews/${name}-800.webp 800w, /previews/${name}.webp 1600w`}
        sizes="(max-width: 896px) 100vw, 896px"
        width={1600}
        height={1000}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="block h-auto w-full transition duration-500 group-hover:scale-[1.015]"
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center transition group-hover:bg-black/25">
        <span className="rounded-full bg-violet-600/95 px-5 py-2.5 text-sm font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100">
          ▶ {label}
        </span>
      </span>
    </Link>
  )
}
