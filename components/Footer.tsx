import Link from 'next/link'
import { getCategories } from '@/lib/cosmic'

export default async function Footer() {
  const categories = await getCategories()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="container-blog py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <Link href="/" className="text-lg font-bold text-gray-900 mb-2 block">
              The Blog
            </Link>
            <p className="text-sm text-gray-500">
              Stories, insights, and ideas.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">© {year} The Blog. All rights reserved.</p>
          <a
            href="https://www.cosmicjs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Powered by Cosmic
          </a>
        </div>
      </div>
    </footer>
  )
}