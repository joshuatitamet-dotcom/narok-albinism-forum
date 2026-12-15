import { Link } from 'react-router-dom'
import { posts } from '../data/posts'

export default function Blogs() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-3xl font-bold text-brand-900 md:text-5xl">Blogs</h1>
        <p className="mt-3 text-lg text-gray-800">
          Stories, news, and awareness messages from the forum.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="rounded-xl bg-white p-6 shadow">
              <p className="text-sm font-medium text-brand-800">{p.date}</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900">{p.title}</h2>
              <p className="mt-3 text-gray-800">{p.summary}</p>
              <Link
                to={`/blogs/${p.slug}`}
                className="mt-4 inline-block font-semibold text-brand-800 underline"
              >
                Read more
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}