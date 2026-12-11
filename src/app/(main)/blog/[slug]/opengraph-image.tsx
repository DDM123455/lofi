import { BLOG_POSTS } from '@/lib/blogPosts'
import { blogOgImage } from '@/lib/blogOgImage'
import { OG_SIZE, OG_CONTENT_TYPE } from '@/lib/ogImage'

export const alt = 'LofiSpace Blog'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return blogOgImage(slug)
}
