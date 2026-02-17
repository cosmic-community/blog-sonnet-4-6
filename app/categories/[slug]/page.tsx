// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getCategories, getPostsByCategory } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((cat) => ({ slug: cat.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return { title: 'Category Not Found' }
  return {
    title: `${category.title} — Blog`,
    description: category.metadata?.description || '',
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const [category, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ])

  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="container-blog py-12">
      {/* Header */}
      <div className="mb-10">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors mb-4 inline-block">
          ← Back to home
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <span className="bg-brand-50 text-brand-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Category
          </span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">{category.title}</h1>
        {category.metadata?.description && (
          <p className="text-lg text-gray-500 max-w-2xl">{category.metadata.description}</p>
        )}
      </div>

      {/* Other Categories */}
      <div className="flex flex-wrap gap-2 mb-10">
        {allCategories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              cat.slug === slug
                ? 'bg-gray-900 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-900 hover:text-gray-900'
            }`}
          >
            {cat.title}
          </Link>
        ))}
      </div>

      {/* Posts */}
      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No posts in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}