import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-blog py-24 text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-500 mb-8">Page not found</p>
      <Link
        href="/"
        className="inline-block bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-700 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}