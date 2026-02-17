import Link from 'next/link'
import { getCategories } from '@/lib/cosmic'

export default async function Header() {
  const categories = await getCategories()

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="container-blog">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
            The Blog
          </Link>

          {/* Nav */}
          <nav className="hidden sm:flex items-center gap-1">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Home
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                {cat.title}
              </Link>
            ))}
          </nav>

          {/* Mobile: just categories as pills */}
          <nav className="sm:hidden flex items-center gap-1 overflow-x-auto">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="text-xs text-gray-600 whitespace-nowrap px-3 py-1.5 rounded-full border border-gray-200 hover:border-gray-900 hover:text-gray-900 transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}