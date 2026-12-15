import { Link, useParams } from 'react-router-dom'
import { posts } from '../data/posts'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-2xl font-bold text-brand-900">Post not found</h1>
        <Link to="/blogs" className="mt-4 inline-block text-brand-800 underline">
          Back to blogs
        </Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <Link to="/blogs" className="text-brand-800 underline">
        Back to blogs
      </Link>
      <p className="mt-6 text-sm font-medium text-brand-800">{post.date}</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-900 md:text-4xl">{post.title}</h1>
      {post.image && (
        <img
          src={post.image}
          alt={post.imageAlt || ''}
          className="mt-6 w-full rounded-xl"
        />
      )}
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-800">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}
