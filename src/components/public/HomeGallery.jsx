import { motion } from 'framer-motion'
import { useState } from 'react'

function GalleryTile({ item, index }) {
  const [failed, setFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-h-[200px] overflow-hidden rounded-2xl border border-white/12 bg-slate-800 shadow-2xl ring-1 ring-slate-950/60 sm:min-h-[220px]"
    >
      {!failed ? (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
        />
      ) : null}
      <div
        className={`absolute inset-0 bg-gradient-to-t ${failed ? 'from-slate-900 via-slate-900/85 to-transparent' : item.gradient}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,255,255,0.16),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/30 to-transparent p-5 pt-12 sm:p-6 sm:pt-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/72">Practice</p>
        <h3 className="mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-white/85">{item.subtitle}</p>
      </div>
    </motion.div>
  )
}

const HERO_IMG = {
  src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=82',
  gradient: 'from-teal-600/82 to-emerald-950/82',
}

const SIDE = [
  {
    src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=82',
    gradient: 'from-amber-600/82 to-orange-950/82',
    title: 'Kitchen & pantry audits',
    subtitle: 'Make home execution realistic',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=82',
    gradient: 'from-slate-700/85 to-slate-950/85',
    title: 'Objective tracking',
    subtitle: 'Composition & adherence signals',
  },
]

const ROW = [
  {
    src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=82',
    gradient: 'from-violet-600/82 to-purple-950/82',
    title: 'Education programs',
    subtitle: 'Families & workplaces',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=82',
    gradient: 'from-cyan-600/82 to-teal-950/82',
    title: 'Lab-aware protocols',
    subtitle: 'Synced with clinicians',
  },
  {
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=82',
    gradient: 'from-emerald-700/82 to-slate-950/82',
    title: 'Hybrid care delivery',
    subtitle: 'Studio + secure telehealth',
  },
]

function LargeFeatured({ index }) {
  const [failed, setFailed] = useState(false)
  const item = { ...HERO_IMG, title: 'Clinical consultations', subtitle: 'Documented pathways · escalation-ready' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-h-[340px] overflow-hidden rounded-3xl border border-white/12 bg-slate-800 shadow-2xl ring-1 ring-slate-950/60 lg:min-h-full"
    >
      {!failed ? (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
      ) : null}
      <div className={`absolute inset-0 bg-gradient-to-br ${failed ? 'from-teal-800 to-slate-950' : item.gradient}`} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/78 via-black/35 to-transparent p-8 pb-10 sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-teal-200/90">Flagship workflow</p>
        <h3 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-3 max-w-lg text-base text-white/88">{item.subtitle}</p>
      </div>
    </motion.div>
  )
}

export function HomeGallery() {
  return (
    <section className="border-y border-slate-800 bg-slate-950 py-[4.5rem] text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-teal-300/95">Facility & methodology</p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.125rem] lg:leading-[1.12]">
              Reliability you can literally see
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400 sm:text-xl">
              Consultancy-grade hygiene: structured consults, education that scales, and programs grounded in labs—not
              fads.
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-x-10 gap-y-6 border-l border-white/10 pl-0 lg:border-l lg:pl-10">
            <div>
              <p className="text-4xl font-semibold tabular-nums tracking-tight text-white">10+ yrs</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Clinical leadership</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tabular-nums tracking-tight text-white">99.2%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Chart closure rate</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tabular-nums tracking-tight text-white">AES-256</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Vault + backups</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7 lg:row-span-2">
            <LargeFeatured index={0} />
          </div>
          <div className="grid gap-5 lg:col-span-5 lg:grid-rows-2 lg:gap-6">
            {SIDE.map((item, i) => (
              <GalleryTile key={item.title} item={item} index={i + 1} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3 lg:mt-6 lg:gap-6">
          {ROW.map((item, i) => (
            <GalleryTile key={item.title} item={item} index={i + 3} />
          ))}
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-slate-600">
          Images are representative · Replace with your clinic photography for brand continuity.
        </p>
      </div>
    </section>
  )
}
