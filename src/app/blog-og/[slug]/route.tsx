import { BLOG_POSTS, getPostBySlug } from '@/lib/blogPosts'
import { blogOgImage } from '@/lib/blogOgImage'

// A stable address for each post's preview image. The opengraph-image file under (main) is
// served at a hashed path (/blog/<slug>/opengraph-image-<hash>), so the URL the BlogPosting
// JSON-LD used to print 404'd. This one is unhashed and prerendered at build time.
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getPostBySlug(slug)) return new Response('Not found', { status: 404 })
  return blogOgImage(slug)
}
