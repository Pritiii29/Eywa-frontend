import { motion } from 'framer-motion'
import {
  Apple,
  ArrowUpRight,
  Beaker,
  Clock,
  Heart,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const CATEGORY_STYLES = {
  Nutrition: {
    gradient: 'from-emerald-400 via-teal-500 to-cyan-700',
    mesh: 'from-emerald-300/40 via-transparent to-teal-900/30',
    chip: 'bg-white/20 text-white backdrop-blur-md ring-1 ring-white/30',
  },
  Wellness: {
    gradient: 'from-sky-400 via-indigo-500 to-violet-700',
    mesh: 'from-cyan-200/40 via-transparent to-indigo-900/35',
    chip: 'bg-white/20 text-white backdrop-blur-md ring-1 ring-white/30',
  },
  Recipes: {
    gradient: 'from-amber-400 via-orange-500 to-rose-600',
    mesh: 'from-yellow-200/35 via-transparent to-rose-900/30',
    chip: 'bg-white/20 text-white backdrop-blur-md ring-1 ring-white/30',
  },
  Science: {
    gradient: 'from-violet-500 via-fuchsia-600 to-purple-900',
    mesh: 'from-fuchsia-300/30 via-transparent to-violet-950/40',
    chip: 'bg-white/20 text-white backdrop-blur-md ring-1 ring-white/30',
  },
}

const CATEGORY_ICON = {
  Nutrition: Apple,
  Wellness: Heart,
  Recipes: UtensilsCrossed,
  Science: Beaker,
}

function CardThumbnail({ category, slug, compact }) {
  const styles = CATEGORY_STYLES[category] || CATEGORY_STYLES.Nutrition
  const Icon = CATEGORY_ICON[category] || Sparkles

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${styles.gradient} ${
        compact
          ? 'aspect-[16/10]'
          : 'aspect-[5/4] min-h-[200px] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[280px]'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${styles.mesh}`}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />
      <div
        className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <Icon
        className={`pointer-events-none absolute text-white drop-shadow-lg ${
          compact
            ? 'right-4 top-4 h-[42%] w-[42%] max-w-[7rem] opacity-[0.18]'
            : 'bottom-[-8%] right-[-6%] h-[70%] w-[70%] max-w-[280px] opacity-[0.14]'
        }`}
        strokeWidth={1.25}
      />
      {/* Decorative initials from slug — unique texture per article */}
      <span
        className="pointer-events-none absolute bottom-4 left-4 select-none font-mono text-[10rem] font-bold leading-none text-white/[0.07]"
        aria-hidden
      >
        {(slug?.slice(0, 2) || 'EW').toUpperCase()}
      </span>
    </div>
  )
}

export function BlogCardFeatured({ post, index }) {
  const styles = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.Nutrition
  const Icon = CATEGORY_ICON[post.category] || Sparkles

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative lg:col-span-2`}
    >
      <div
        className={`pointer-events-none absolute -inset-px rounded-[1.65rem] bg-gradient-to-r opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100 ${styles.gradient}`}
      />
      <Link
        to={`/blogs/${post.slug}`}
        className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/[0.04] ring-1 ring-slate-900/[0.04] transition duration-300 hover:border-slate-300/90 hover:shadow-xl dark:border-slate-700/90 dark:bg-slate-900 dark:ring-white/[0.06] dark:hover:border-slate-600 lg:flex-row`}
      >
        <div className="relative lg:w-[46%]">
          <CardThumbnail category={post.category} slug={post.slug} compact={false} />
          <span
            className={`absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${styles.chip}`}
          >
            <Icon className="h-3.5 w-3.5 opacity-95" aria-hidden /> {post.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center p-7 sm:p-9 lg:max-w-[54%]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 shrink-0" /> {post.readTime}
            </span>
            <span className="text-slate-400 dark:text-slate-500">{post.date}</span>
          </div>

          <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300 sm:text-[1.75rem] sm:leading-snug lg:text-[1.85rem]">
            {post.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {post.excerpt}
          </p>

          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-400">
            Read article
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white dark:bg-teal-950/80 dark:text-teal-300 dark:group-hover:bg-teal-500 dark:group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

export function BlogCardCompact({ post, index }) {
  const styles = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.Nutrition
  const Icon = CATEGORY_ICON[post.category] || Sparkles

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08 + index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative h-full`}
    >
      <div
        className={`pointer-events-none absolute -inset-px rounded-[1.4rem] bg-gradient-to-br opacity-0 blur transition-opacity duration-500 group-hover:opacity-90 ${styles.gradient}`}
      />
      <Link
        to={`/blogs/${post.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/[0.03] ring-1 ring-slate-900/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/[0.12] hover:ring-teal-500/20 dark:border-slate-700/90 dark:bg-slate-900 dark:ring-white/[0.05] dark:hover:border-slate-600 dark:hover:shadow-teal-900/25"
      >
        <div className="relative shrink-0">
          <CardThumbnail category={post.category} slug={post.slug} compact />
          <span
            className={`absolute left-4 top-4 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${styles.chip}`}
          >
            <Icon className="h-3 w-3 opacity-95" aria-hidden /> {post.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readTime}
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="font-normal normal-case tracking-normal">{post.date}</span>
          </div>

          <h2 className="mt-3 flex-1 text-balance text-lg font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
            {post.title}
          </h2>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {post.excerpt}
          </p>

          <span className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-teal-700 dark:border-slate-800 dark:text-teal-400">
            Continue reading
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-teal-500">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
