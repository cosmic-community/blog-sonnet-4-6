// app/posts/[slug]/page.tsx
import { getPostBySlug, getPosts } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.metadata?.excerpt || '',
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const { metadata } = post
  const author = metadata?.author
  const category = metadata?.category
  const featuredImage = metadata?.featured_image
  const publishedDate = metadata?.published_date
    ? new Date(metadata.published_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <article className="container-blog py-12 max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
        <span>/</span>
        {category && (
          <>
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-gray-900 transition-colors"
            >
              {category.title}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-gray-900 font-medium truncate">{post.title}</span>
      </nav>

      {/* Category Badge */}
      {category && (
        <Link href={`/categories/${category.slug}`}>
          <span className="inline-block bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 hover:bg-brand-100 transition-colors">
            {category.title}
          </span>
        </Link>
      )}

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
        {post.title}
      </h1>

      {/* Author + Date */}
      <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
            {author.metadata?.profile_photo?.imgix_url ? (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={author.title}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">
                  {author.title.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                {author.title}
              </p>
              {publishedDate && (
                <p className="text-xs text-gray-500">{publishedDate}</p>
              )}
            </div>
          </Link>
        )}
        {!author && publishedDate && (
          <p className="text-sm text-gray-500">{publishedDate}</p>
        )}
      </div>

      {/* Featured Image */}
      {featuredImage?.imgix_url && (
        <div className="mb-10 rounded-2xl overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=1400&h=700&fit=crop&auto=format,compress`}
            alt={post.title}
            width={700}
            height={350}
            className="w-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      {metadata?.content && (
        <div className="prose prose-lg prose-gray max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {metadata.content}
          </ReactMarkdown>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        {author && (
          <Link
            href={`/authors/${author.slug}`}
            className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors group"
          >
            {author.metadata?.profile_photo?.imgix_url ? (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={author.title}
                width={60}
                height={60}
                className="w-14 h-14 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                <span className="text-gray-500 font-semibold">
                  {author.title.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-500 mb-1">Written by</p>
              <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                {author.title}
              </p>
              {author.metadata?.bio && (
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {author.metadata.bio}
                </p>
              )}
            </div>
          </Link>
        )}
        <div className="mt-6">
          <Link
            href="/"
            className="text-brand-600 hover:text-brand-700 font-medium text-sm flex items-center gap-1 transition-colors"
          >
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}