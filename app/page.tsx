import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryFilter from '@/components/CategoryFilter'
import type { Post, Category } from '@/types'

export default async function HomePage() {
  const [posts, categories]: [Post[], Category[]] = await Promise.all([
    getPosts(),
    getCategories(),
  ])

  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div className="container-blog py-12">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
          The Blog
        </h1>
        <p className="text-lg text-gray-500">
          Stories, insights, and ideas from our writers.
        </p>
      </div>

      {/* Featured Post */}
      {featuredPost && (
        <div className="mb-14">
          <PostCard post={featuredPost} featured />
        </div>
      )}

      {/* Category Filter + Grid */}
      <div>
        <CategoryFilter categories={categories} posts={remainingPosts} />
      </div>
    </div>
  )
}