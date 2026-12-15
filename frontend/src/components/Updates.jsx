import { Link } from 'react-router-dom'
import { posts } from '../data/posts'

export default function Updates() {
  return (
    <section id="updates" className="scroll-mt-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-brand-900 md:text-4xl">Latest updates</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug} className="rounded-xl bg-white p-6 shadow">
              {p.image && (
                <img
                  src={p.image}
                  alt={p.imageAlt || ''}
                  loading="lazy"
                  className="mb-4 h-44 w-full rounded-lg object-cover"
                />
              )}
              <p className="text-sm font-medium text-brand-800">{p.date}</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">{p.title}</h3>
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
        <Link to="/blogs" className="mt-8 inline-block font-semibold text-brand-800 underline">
          View all blogs →
        </Link>
      </div>
    </section>
  )
}
