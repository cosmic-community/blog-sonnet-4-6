import Link from 'next/link'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const { metadata } = post
  const category = metadata?.category
  const author = metadata?.author
  const featuredImage = metadata?.featured_image
  const publishedDate = metadata?.published_date
    ? new Date(metadata.published_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  if (featured) {
    return (
      <Link href={`/posts/${post.slug}`} className="group block">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          {/* Image */}
          {featuredImage?.imgix_url && (
            <div className="h-64 lg:h-auto overflow-hidden">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=700&fit=crop&auto=format,compress`}
                alt={post.title}
                width={600}
                height={400}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            {category && (
              <span className="inline-block bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 w-fit">
                {category.title}
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-brand-600 transition-colors">
              {post.title}
            </h2>
            {metadata?.excerpt && (
              <p className="text-gray-600 mb-6 leading-relaxed">
                {metadata.excerpt}
              </p>
            )}
            <div className="flex items-center gap-3 mt-auto">
              {author?.metadata?.profile_photo?.imgix_url && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                  alt={author.title}
                  width={30}
                  height={30}
                  className="w-7 h-7 rounded-full object-cover"
                />
              )}
              {author && (
                <span className="text-sm font-medium text-gray-700">{author.title}</span>
              )}
              {publishedDate && (
                <>
                  <span className="text-gray-300">·</span>
                  <span className="text-sm text-gray-500">{publishedDate}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/posts/${post.slug}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col">
        {/* Image */}
        {featuredImage?.imgix_url && (
          <div className="h-48 overflow-hidden flex-shrink-0">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={200}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          {category && (
            <span className="inline-block bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-3 w-fit">
              {category.title}
            </span>
          )}
          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-brand-600 transition-colors flex-1">
            {post.title}
          </h3>
          {metadata?.excerpt && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-3 leading-relaxed">
              {metadata.excerpt}
            </p>
          )}
          <div className="flex items-center gap-2 mt-auto pt-4 border-t border-gray-50">
            {author?.metadata?.profile_photo?.imgix_url && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                alt={author.title}
                width={26}
                height={26}
                className="w-6 h-6 rounded-full object-cover"
              />
            )}
            {author && (
              <span className="text-xs font-medium text-gray-600">{author.title}</span>
            )}
            {publishedDate && (
              <>
                <span className="text-gray-300">·</span>
                <span className="text-xs text-gray-400">{publishedDate}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}