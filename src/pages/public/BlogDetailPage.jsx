import { motion } from 'framer-motion'
import { ArrowLeft, Clock } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { BLOG_POSTS } from '../../data/blogPosts'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    return <Navigate to="/blogs" replace />
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 lg:px-6 lg:py-20">
      <Link
        to="/blogs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" /> Back to blogs
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
          {post.category}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" /> {post.readTime}
          </span>
        </div>

        <div className="prose prose-slate mt-10 max-w-none dark:prose-invert">
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          {post.body.map((para, idx) => (
            <p key={idx} className="mt-6 leading-relaxed text-slate-700 dark:text-slate-300">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-gradient-to-br from-teal-600 to-emerald-700 px-8 py-10 text-center text-white">
          <p className="text-lg font-semibold">Ready for a personalized plan?</p>
          <Link
            to="/plans"
            className="mt-6 inline-flex rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-teal-700 hover:bg-teal-50"
          >
            Explore plans
          </Link>
        </div>
      </motion.article>
    </main>
  )
}
