// app/authors/[slug]/page.tsx
import { getAuthorBySlug, getAuthors, getPostsByAuthor } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const authors = await getAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) return { title: 'Author Not Found' }
  return {
    title: `${author.title} — Blog`,
    description: author.metadata?.bio || '',
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="container-blog py-12">
      {/* Author Profile */}
      <div className="mb-12">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6 inline-block">
          ← Back to home
        </Link>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {author.metadata?.profile_photo?.imgix_url ? (
            <img
              src={`${author.metadata.profile_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={author.title}
              width={100}
              height={100}
              className="w-24 h-24 rounded-full object-cover shadow-md flex-shrink-0"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              <span className="text-gray-500 text-3xl font-bold">{author.title.charAt(0)}</span>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{author.title}</h1>
            {author.metadata?.bio && (
              <p className="text-gray-600 text-base max-w-2xl mb-3">{author.metadata.bio}</p>
            )}
            {author.metadata?.social_link && (
              <a
                href={author.metadata.social_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Follow on X
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Author's Posts */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Posts by {author.title}
          <span className="ml-2 text-base font-normal text-gray-400">
            ({posts.length} {posts.length === 1 ? 'post' : 'posts'})
          </span>
        </h2>

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No posts yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}