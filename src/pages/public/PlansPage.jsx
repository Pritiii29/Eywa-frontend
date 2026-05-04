import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Modal } from '../../components/Modal'
import { PlanCardSkeleton } from '../../components/public/Skeleton'
import { useAuth } from '../../contexts/AuthContext'
import { MARKETING_PLANS } from '../../data/marketingPlans'

export default function PlansPage() {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [detail, setDetail] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 400)
    return () => clearTimeout(t)
  }, [])

  function startCheckout() {
    if (!isAuthenticated || user?.role !== 'client') {
      toast.message('Please sign in as a client to purchase.')
      navigate('/login', { state: { from: '/plans' } })
      return
    }
    setProcessing(true)
    window.setTimeout(() => {
      navigate('/payment/success', { state: { plan: detail } })
      setProcessing(false)
      setDetail(null)
    }, 1400)
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/50 p-8 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
          Pricing
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900 dark:text-white">
          Plans engineered for consistency
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Compare each plan clearly, preview all deliverables, and choose what matches your lifestyle
          and health goals best.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2">
        {!loaded
          ? Array.from({ length: 4 }).map((_, i) => <PlanCardSkeleton key={i} />)
          : MARKETING_PLANS.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className={`relative overflow-hidden rounded-[2rem] border bg-gradient-to-b p-8 shadow-sm ${
                  plan.highlight
                    ? 'border-teal-300 from-teal-50 to-white ring-2 ring-teal-400/35 dark:border-teal-700 dark:from-teal-950/50 dark:to-slate-900'
                    : 'border-slate-200 from-white to-slate-50 dark:border-slate-700 dark:from-slate-900 dark:to-slate-950'
                }`}
              >
                {plan.highlight ? (
                  <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    <Sparkles className="h-3 w-3" /> Popular
                  </span>
                ) : null}
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {plan.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-teal-800 dark:text-teal-300">
                  {plan.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {plan.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-700">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Starting at
                    </p>
                    <p className="text-4xl font-bold text-slate-900 dark:text-white">
                      ₹{plan.price.toLocaleString('en-IN')}
                      <span className="text-base font-medium text-slate-500">{plan.period}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetail(plan)}
                    className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                  >
                    Buy Now
                  </button>
                </div>
              </motion.div>
            ))}
      </div>

      <section className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900/60 sm:grid-cols-3">
        {[
          ['Weekly Check-ins', 'Track progress with structured feedback every week.'],
          ['Personal Meal Charts', 'Realistic meal options for home, office, and travel.'],
          ['Priority Support', 'Fast WhatsApp and email support for ongoing guidance.'],
        ].map(([title, text], i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{text}</p>
          </motion.div>
        ))}
      </section>

      <Modal
        open={Boolean(detail)}
        title={detail?.title || ''}
        onClose={() => !processing && setDetail(null)}
        footer={
          <>
            <button
              type="button"
              disabled={processing}
              onClick={() => !processing && setDetail(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm disabled:opacity-50 dark:border-slate-600"
            >
              Close
            </button>
            <button
              type="button"
              disabled={processing}
              onClick={startCheckout}
              className="rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-md disabled:opacity-60"
            >
              {processing ? 'Processing…' : 'Proceed to Payment'}
            </button>
          </>
        }
      >
        {detail ? (
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>{detail.description}</p>
            <ul className="space-y-2">
              {detail.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" /> {f}
                </li>
              ))}
            </ul>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              ₹{detail.price.toLocaleString('en-IN')}
              {detail.period}
            </p>
            {processing ? (
              <div className="space-y-2 pt-2">
                <div className="h-2 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
                <p className="text-xs text-slate-500">Securing Razorpay checkout…</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </main>
  )
}
