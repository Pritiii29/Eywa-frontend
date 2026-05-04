import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Dna,
  Flame,
  GlassWater,
  MessageCircle,
  Phone,
  Pill,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCheck,
  Zap,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { LandingFloatingActions } from '../../components/public/LandingFloatingActions'
import { BlogCompactSkeleton, PlanCardSkeleton } from '../../components/public/Skeleton'
import { BLOG_POSTS } from '../../data/blogPosts'

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

const plans = [
  {
    title: 'Weight Management',
    features: ['Fat loss roadmap', 'Weekly diet review', 'Meal swap guidance'],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Clinical Diet Plan',
    features: ['PCOS/Thyroid support', 'Lab-aware nutrition', 'Doctor sync notes'],
    color: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Busy Lifestyle Plan',
    features: ['15-min meal templates', 'Travel meal protocols', 'On-the-go coaching'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Detox Plan',
    features: ['Gut reset strategy', 'Hydration protocol', 'Inflammation-safe menus'],
    color: 'from-purple-500 to-indigo-600',
  },
]

const expertise = [
  { title: 'PCOS & Hormonal Health', icon: Dna, desc: 'Cycle-syncing nutrition and insulin sensitivity protocols.' },
  { title: 'Diabetes Management', icon: Activity, desc: 'Continuous glucose monitoring (CGM) aware diet plans.' },
  { title: 'Gut Health & IBS', icon: GlassWater, desc: 'Low FODMAP and microbiome-focused restoration strategies.' },
  { title: 'Sports & Performance', icon: Flame, desc: 'Precision fueling for athletes and high-performance individuals.' },
  { title: 'Mental Wellness', icon: Brain, desc: 'Nutritional psychiatry focusing on the gut-brain axis.' },
  { title: 'Chronic Care', icon: Pill, desc: 'Support for thyroid, hypertension, and autoimmune recovery.' },
]

const faqs = [
  { q: 'How long does it take to see results?', a: 'Most clients report improved energy and digestion within 7-10 days. Measurable body composition changes typically take 4-6 weeks of consistent follow-up.' },
  { q: 'Is the diet plan restrictive?', a: 'No. We follow a "Meal Swap" philosophy where we find healthier alternatives for your favorite foods rather than banning them entirely.' },
  { q: 'Do I need to take supplements?', a: 'We prioritize whole foods. Supplements are only recommended if your lab reports show specific clinical deficiencies.' },
  { q: 'Can I follow the plan while traveling?', a: 'Yes. We provide specific "Travel Protocols" and restaurant ordering guides for our Busy Lifestyle Plan members.' },
]

function HeroVisual({ onPlay }) {
  const reduce = useReducedMotion()

  return (
    <div className="relative">
      <div className="absolute -left-10 -top-12 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-900/35" aria-hidden />
      <div className="absolute -bottom-12 -right-8 h-60 w-60 rounded-full bg-emerald-200/45 blur-3xl dark:bg-emerald-900/35" aria-hidden />
      <motion.div
        className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-white shadow-[0_30px_80px_-42px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/[0.04] dark:border-slate-700 dark:bg-slate-900 dark:shadow-none"
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { y: -6 }}
      >
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=82"
          alt="Healthy nutritious meal consultation"
          className="aspect-[16/14] max-h-[480px] w-full object-cover sm:aspect-auto sm:min-h-[430px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-6 sm:p-8">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white drop-shadow-sm">Ewya Lifestyle Programs</p>
            <p className="max-w-[18rem] text-xs leading-relaxed text-slate-800/85 dark:text-white/85">
              High-trust consultations with structured follow-ups · Telehealth-ready
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={onPlay}
            className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 shadow-xl ring-4 ring-teal-500/30 backdrop-blur dark:bg-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 text-white shadow-inner">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden />
            </span>
            Watch story
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-100 dark:border-slate-800">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-6 text-left"
      >
        <span className="text-lg font-semibold text-slate-900 dark:text-white">{faq.q}</span>
        <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 dark:text-slate-400">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function HomePage() {
  const [loadingCards, setLoadingCards] = useState(true)
  const [videoOpen, setVideoOpen] = useState(false)
  const [quickBook, setQuickBook] = useState({ patientName: '', date: '', mobile: '' })
  const [bookingPulse, setBookingPulse] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '', goal: 'Weight Management' })
  const blogPreview = useMemo(() => BLOG_POSTS.slice(0, 3), [])
  const reduce = useReducedMotion()

  useEffect(() => {
    const t = setTimeout(() => setLoadingCards(false), 500)
    return () => clearTimeout(t)
  }, [])

  function submitContact(e) {
    e.preventDefault()
    toast.success('Thanks! Ewya team will contact you shortly.')
    setForm({ name: '', email: '', message: '' })
  }

  function submitQuickBook(e) {
    e.preventDefault()
    if (!quickBook.mobile.trim()) {
      toast.error('Please add your mobile number so we can confirm your slot.')
      return
    }
    toast.success(`Thanks ${quickBook.patientName || 'friend'} — we\'ll WhatsApp confirmation shortly.`)
    setBookingPulse(true)
    window.setTimeout(() => setBookingPulse(false), 900)
    setQuickBook({ patientName: '', date: '', mobile: '' })
  }

  return (
    <main className="overflow-visible bg-white dark:bg-slate-950">
      <LandingFloatingActions />

      {/* Hero */}
      <section className="relative isolate overflow-visible border-b border-emerald-100/80 bg-[radial-gradient(circle_at_12%_-10%,rgba(185,239,213,0.55),transparent_52%),linear-gradient(to_bottom,#ffffff_0%,#f8fffc_52%,#f0f9ff_100%)] pb-16 pt-14 dark:border-slate-800 dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-72 rounded-[3rem] bg-gradient-to-r from-emerald-200/25 via-transparent to-sky-200/25 blur-3xl dark:from-teal-800/35 dark:to-sky-900/40" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:gap-14 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-14 lg:px-8 lg:pt-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
            }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-800 shadow-[0_8px_32px_-18px_rgba(45,212,191,0.55)] ring-1 ring-emerald-200 dark:bg-emerald-950/55 dark:text-emerald-100 dark:ring-emerald-800"
            >
              <Sparkles className="h-3.5 w-3.5" /> Ewya nutrition clinic
            </motion.span>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-[2.5rem] font-bold uppercase leading-[1.1] tracking-tight text-[#22304a] sm:text-[3rem] lg:text-[4rem]"
            >
              Beyond Diets. <br /> <span className="text-emerald-600">Pure Health.</span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-6 max-w-xl text-[1.125rem] leading-relaxed text-slate-600 dark:text-slate-400"
            >
              Scientific nutrition protocols designed for PCOS, Diabetes, and sustainable weight management. No magic pills, just real biology.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-10 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                to="/register"
                className="inline-flex min-h-[58px] min-w-[220px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-8 text-[15px] font-bold uppercase tracking-wide text-white shadow-[0_20px_50px_-26px_rgba(16,185,129,0.75)] hover:brightness-105"
              >
                Start My Journey <ArrowRight className="h-[18px] w-[18px]" />
              </Link>
              <motion.button
                type="button"
                onClick={() => setVideoOpen(true)}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-3 text-[15px] font-semibold text-slate-800 dark:text-white"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-teal-600 shadow-xl ring-2 ring-teal-200 dark:bg-slate-900 dark:text-teal-300 dark:ring-teal-900">
                  <Play className="ml-1 h-5 w-5 fill-teal-600 dark:fill-teal-300" />
                </span>
                See our results
              </motion.button>
            </motion.div>
          </motion.div>

          <div className="relative lg:col-span-6 xl:col-span-7">
            <HeroVisual onPlay={() => setVideoOpen(true)} />
          </div>
        </div>

        {/* Quick booking strip */}
        <motion.form
          onSubmit={submitQuickBook}
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-10 mx-auto w-[min(100%,70rem)] max-w-7xl rounded-[2.5rem] border border-emerald-100/90 bg-white/95 p-6 shadow-[0_35px_90px_-45px_rgba(15,118,110,0.45)] ring-1 ring-teal-100/70 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/93 lg:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-teal-700 dark:text-teal-400">
                Direct Consultation
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                Get a 15-min Slot Today
              </h3>
            </div>
            <p className="text-sm font-medium text-slate-500">We respond within 30 mins on WhatsApp</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <label className="group flex flex-col gap-2 text-xs font-black uppercase tracking-widest text-slate-400 lg:col-span-3">
              Full Name
              <span className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 transition group-focus-within:border-teal-400 dark:border-slate-800 dark:bg-slate-900">
                <Stethoscope className="h-5 w-5 text-teal-500" />
                <input
                  value={quickBook.patientName}
                  onChange={(e) => setQuickBook((b) => ({ ...b, patientName: e.target.value }))}
                  placeholder="e.g., Sana Khan"
                  className="flex-1 bg-transparent text-sm font-bold text-slate-900 outline-none dark:text-white"
                />
              </span>
            </label>

            <label className="group flex flex-col gap-2 text-xs font-black uppercase tracking-widest text-slate-400 lg:col-span-3">
              Preferred Date
              <span className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 transition group-focus-within:border-sky-400 dark:border-slate-800 dark:bg-slate-900">
                <CalendarDays className="h-5 w-5 text-sky-600" />
                <input
                  type="date"
                  value={quickBook.date}
                  onChange={(e) => setQuickBook((b) => ({ ...b, date: e.target.value }))}
                  className="flex-1 bg-transparent text-sm font-bold text-slate-900 outline-none dark:text-white"
                />
              </span>
            </label>

            <label className="group flex flex-col gap-2 text-xs font-black uppercase tracking-widest text-slate-400 lg:col-span-4">
              WhatsApp Number
              <span className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 transition group-focus-within:border-emerald-400 dark:border-slate-800 dark:bg-slate-900">
                <Phone className="h-5 w-5 text-emerald-600" />
                <input
                  inputMode="tel"
                  value={quickBook.mobile}
                  onChange={(e) => setQuickBook((b) => ({ ...b, mobile: e.target.value }))}
                  placeholder="+91 ..."
                  required
                  className="flex-1 bg-transparent text-sm font-bold text-slate-900 outline-none dark:text-white"
                />
              </span>
            </label>

            <div className="flex items-end lg:col-span-2">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex h-[56px] w-full items-center justify-center rounded-2xl bg-slate-900 text-[13px] font-black uppercase tracking-[0.2em] text-white shadow-xl dark:bg-teal-600"
              >
                Confirm
              </motion.button>
            </div>
          </div>
        </motion.form>
      </section>

      {/* Clinical Expertise Grid */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-5xl">
              Specialized Clinical Nutrition
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              We don't do generic. Our protocols are built for specific medical conditions and performance goals.
            </p>
          </motion.div>

          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ delay: i * 0.05 }}
                className="group rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:ring-teal-200 dark:bg-slate-900 dark:ring-slate-800"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 transition-transform group-hover:scale-110">
                  <item.icon size={28} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                <div className="mt-6 h-1 w-10 bg-teal-500 rounded-full transition-all group-hover:w-20" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section className="border-y border-slate-100 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { icon: UserRoundCheck, label: '5000+ Success Stories', sub: 'Verified transformations' },
            { icon: Award, label: 'ISO Certified Care', sub: 'Medical grade standards' },
            { icon: ClipboardList, label: '100% Custom Plans', sub: 'No automated templates' },
            { icon: Zap, label: 'WhatsApp Coaching', sub: 'Real-time expert support' },
          ].map((item) => (
            <motion.div
              key={item.label}
              {...fadeUp}
              className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30">
                <item.icon size={24} />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{item.label}</p>
                <p className="text-xs font-medium text-slate-500">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Plans / services */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Choose Your Program</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Select the plan that matches your health goal and current lifestyle.
              </p>
            </div>
            <Link to="/plans" className="text-sm font-bold uppercase tracking-widest text-teal-600 hover:text-teal-700">
              Compare All Plans →
            </Link>
          </motion.div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {loadingCards
              ? Array.from({ length: 4 }).map((_, i) => <PlanCardSkeleton key={i} />)
              : plans.map((plan, i) => (
                <motion.div
                  key={plan.title}
                  {...fadeUp}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -10 }}
                  className="relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${plan.color} opacity-10`} />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{plan.title}</h3>
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`mt-10 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r ${plan.color} py-4 text-sm font-bold text-white transition-transform active:scale-95`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Ewya Ecosystem */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[4rem] bg-slate-900 p-8 lg:p-16 text-white">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 via-transparent to-sky-600/20" />
            
            <div className="relative grid gap-16 lg:grid-cols-2 lg:items-center">
              <motion.div {...fadeUp}>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-teal-400">The Ewya Method</p>
                <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
                  A Unified Digital Health Experience
                </h2>
                <div className="mt-12 space-y-10">
                  {[
                    { t: 'Smart Health Monitoring', d: 'Track body metrics and symptoms directly in the Ewya dashboard.', i: Activity },
                    { t: 'Dietitian Sync', d: 'Bi-weekly reviews with your assigned expert to recalibrate your strategy.', i: Stethoscope },
                    { t: 'Custom Meal Builder', d: 'Instantly swap ingredients to suit your kitchen or travel needs.', i: GlassWater },
                  ].map((item) => (
                    <div key={item.t} className="flex gap-6">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                        <item.i size={28} className="text-teal-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{item.t}</h3>
                        <p className="mt-2 text-slate-400">{item.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-square lg:aspect-auto lg:h-[600px]"
              >
                <div className="absolute inset-0 bg-teal-500/20 blur-[100px]" />
                <img
                  src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=80"
                  alt="App dashboard interface"
                  className="relative h-full w-full rounded-[3rem] object-cover shadow-2xl ring-1 ring-white/20"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert section */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div {...fadeUp} className="relative group">
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-teal-500 to-sky-500 opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
              <div className="relative overflow-hidden rounded-[3rem] border-8 border-white dark:border-slate-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80"
                  alt="Dr. Riya Sharma"
                  className="h-[500px] w-full object-cover transition-all duration-700"
                />
              </div>
            </motion.div>
            <motion.div {...fadeUp}>
              <p className="text-xs font-black uppercase tracking-widest text-teal-600">Expert Guidance</p>
              <h2 className="mt-6 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
                Dr. Riya Sharma <br /> <span className="text-slate-400 font-medium text-3xl italic">Clinical Dietitian</span>
              </h2>
              <p className="mt-8 text-xl leading-relaxed text-slate-600 dark:text-slate-400">
                With over 12 years in metabolic health, I've seen that health isn't about eating less—it's about fueling right. My mission with Ewya is to provide medical-grade nutrition that works for your real life.
              </p>
              <div className="mt-10 flex gap-10">
                <div>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">12+</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Years Exp.</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">5K+</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Success Cases</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[4rem] bg-slate-50 p-8 dark:bg-slate-900 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

            <div className="relative grid gap-16 lg:grid-cols-2">
              <motion.div {...fadeUp}>
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
                  Request a <span className="text-teal-600">Consultation</span>
                </h2>
                <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  Ready to take the next step? Fill out the form and our clinical coordination team will reach out to schedule your 1-on-1 session with our experts.
                </p>
                
                <div className="mt-10 space-y-6">
                  {[
                    { t: 'Call us directly', v: '+91 98765 43210', i: Phone },
                    { t: 'Email support', v: 'care@ewya.life', i: Sparkles },
                    { t: 'Visit our clinic', v: 'Cyber City, Gurugram', i: Stethoscope }
                  ].map(item => (
                    <div key={item.t} className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-slate-800">
                        <item.i size={20} className="text-teal-600" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{item.t}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{item.v}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.form 
                {...fadeUp} 
                onSubmit={submitContact}
                className="rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-slate-200/50 dark:bg-slate-800 dark:shadow-none"
              >
                <div className="grid gap-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400">Your Name</label>
                      <input 
                        required
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-sm font-medium outline-none focus:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
                      <input 
                        required
                        type="email"
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-sm font-medium outline-none focus:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Primary Goal</label>
                    <select 
                      value={form.goal}
                      onChange={e => setForm({...form, goal: e.target.value})}
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-sm font-medium outline-none focus:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option>Weight Management</option>
                      <option>Clinical (PCOS/Thyroid)</option>
                      <option>Sports Nutrition</option>
                      <option>Gut Health</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Your Message</label>
                    <textarea 
                      required
                      rows={4}
                      value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      placeholder="Briefly describe your health background..."
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-sm font-medium outline-none focus:border-teal-400 dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="mt-2 w-full rounded-2xl bg-teal-600 py-5 text-[13px] font-black uppercase tracking-[0.25em] text-white shadow-xl shadow-teal-600/20 hover:bg-teal-700"
                  >
                    Submit Request
                  </button>
                </div>
              </motion.form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-slate-50 py-24 lg:py-32 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Common Questions</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Everything you need to know about our approach.</p>
          </motion.div>
          <div className="mt-16">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[3rem] bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 px-8 py-20 text-center text-white shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.1),transparent_30%)]" />
          <h2 className="relative text-4xl font-bold sm:text-5xl">Take the First Step</h2>
          <p className="relative mx-auto mt-6 max-w-xl text-lg text-white/90">
            Join Ewya today and experience nutrition that is designed for your body, your habits, and your goals.
          </p>
          <div className="relative mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-10 py-4 text-[15px] font-black uppercase tracking-widest text-teal-700 shadow-xl transition hover:-translate-y-1 active:translate-y-0"
            >
              Start Now
            </Link>
            <a
              href="https://wa.me/919876543210"
              className="inline-flex items-center justify-center rounded-2xl bg-white/10 border border-white/20 px-10 py-4 text-[15px] font-black uppercase tracking-widest text-white backdrop-blur-md transition hover:bg-white/20"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>

      {/* Blog preview */}
      <section className="py-24 lg:py-32 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-teal-600">Nutrition Desk</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white">Health Insights</h2>
          </div>
          <Link to="/blogs" className="text-sm font-bold text-teal-700 dark:text-teal-400">View All Post →</Link>
        </motion.div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {loadingCards
            ? Array.from({ length: 3 }).map((_, i) => <BlogCompactSkeleton key={i} />)
            : blogPreview.map((post, i) => (
              <motion.article key={post.slug} {...fadeUp} transition={{ delay: i * 0.1 }} className="group rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-black uppercase tracking-wider text-teal-600">{post.category}</p>
                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors">{post.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                <Link to={`/blogs/${post.slug}`} className="mt-6 inline-flex text-sm font-black uppercase tracking-widest text-slate-400 hover:text-teal-600 transition-colors">Read Article</Link>
              </motion.article>
            ))}
        </div>
      </section>

      <AnimatePresence>
        {videoOpen ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/20 bg-black"
            >
              <button 
                onClick={() => setVideoOpen(false)}
                className="absolute top-6 right-6 z-20 h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
              <iframe
                src="https://www.youtube-nocookie.com/embed/7yLvT_rz2Lc?rel=0&modestbranding=1&autoplay=1"
                title="Ewya walkthrough"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  )
}
