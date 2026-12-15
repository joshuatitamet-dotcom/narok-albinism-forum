import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-brand-900">Page not found</h1>
      <p className="mt-3 text-lg text-gray-800">
        Sorry, we couldn't find that page.
      </p>
      <Link to="/" className="mt-6 inline-block text-brand-800 underline">
        Go to the home page
      </Link>
    </section>
  )
}