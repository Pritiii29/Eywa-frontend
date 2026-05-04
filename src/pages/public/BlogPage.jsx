import { motion } from 'framer-motion'
import { BookOpen, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { BlogCardCompact, BlogCardFeatured } from '../../components/public/BlogCard'
import {
  BlogCompactSkeleton,
  BlogFeaturedSkeleton,
} from '../../components/public/Skeleton'
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/blogPosts'

export default function BlogPage() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 480)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const okCat = cat === 'All' || p.category === cat
      const okQ =
        !q.trim() ||
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(q.toLowerCase())
      return okCat && okQ
    })
  }, [cat, q])

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <main className="relative mx-auto max-w-6xl px-4 py-16 lg:px-6 lg:py-20">
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-teal-400/20 blur-[100px] dark:bg-teal-600/15"
        aria-hidden
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal-800 ring-1 ring-teal-500/20 dark:text-teal-200 dark:ring-teal-500/30">
            <BookOpen className="h-3.5 w-3.5" /> EWYA Editorial
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-[2.65rem] md:leading-tight">
            Insights that fit real routines
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Clinical clarity without the jargon—browse by topic or search instantly.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-sm font-medium tabular-nums text-slate-500 dark:text-slate-400"
        >
          {loading ? '…' : `${filtered.length}`}
          {!loading ? ` article${filtered.length === 1 ? '' : 's'}` : null}
          {!loading && q.trim() ? ' · filtered' : null}
        </motion.p>
      </div>

      <div className="relative mt-10 flex flex-col gap-5 lg:flex-row lg:items-stretch lg:justify-between lg:gap-8">
        <div className="relative max-w-xl flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search headlines, topics…"
            className="w-full rounded-2xl border border-slate-200/90 bg-white/90 py-3.5 pl-11 pr-4 text-sm shadow-sm shadow-slate-900/[0.02] outline-none ring-0 backdrop-blur transition placeholder:text-slate-400 focus:border-teal-500 focus:shadow-md focus:shadow-teal-500/10 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:focus:border-teal-400"
          />
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto pb-1 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0">
          {BLOG_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`snap-start whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition ${
                cat === c
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg shadow-teal-600/25'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-14 space-y-10">
        {loading ? (
          <>
            <BlogFeaturedSkeleton />
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <BlogCompactSkeleton key={i} />
              ))}
            </div>
          </>
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-slate-500 dark:text-slate-400">
            No articles match your filters. Try another topic or clear search.
          </p>
        ) : (
          <>
            {featured ? <BlogCardFeatured post={featured} index={0} /> : null}
            {rest.length > 0 ? (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {rest.map((post, i) => (
                  <BlogCardCompact key={post.slug} post={post} index={i} />
                ))}
              </div>
            ) : null}
          </>
        )}
      </div>
    </main>
  )
}
