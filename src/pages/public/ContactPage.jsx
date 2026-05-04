import { motion } from 'framer-motion'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    toast.success('Thanks! Our desk will reply within one business day.')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/50 px-6 py-10 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:px-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-semibold text-slate-900 dark:text-white sm:text-5xl">
          Contact Ewya
        </motion.h1>
        <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
          Share your goal, timeline, and routine. Our team will suggest the right consultation flow.
        </p>
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Talk to our care desk</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Questions before you enroll? Our coordination team responds quickly on call, email, and
            WhatsApp.
          </p>
          <ul className="mt-10 space-y-6 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-teal-600 dark:text-teal-400" />
              hello@ewya.care
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-teal-600 dark:text-teal-400" />
              +91 98765 43210
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-teal-600 dark:text-teal-400" />
              Bengaluru HQ · Hybrid nationwide consults
            </li>
          </ul>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp us
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 py-3 text-sm font-semibold text-white shadow-md hover:brightness-105"
            >
              Send message
            </button>
          </form>
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 overflow-hidden rounded-[2rem] border border-slate-200 dark:border-slate-800"
      >
        <div className="relative flex aspect-[21/9] min-h-[240px] w-full items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50 to-slate-200 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
          <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(circle_at_40%_40%,rgba(13,148,136,0.35),transparent_55%)]" />
          <div className="relative flex flex-col items-center gap-2 text-center">
            <MapPin className="h-10 w-10 text-teal-700 dark:text-teal-400" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Bengaluru studio · Hybrid nationwide
            </p>
            <p className="max-w-md px-4 text-xs text-slate-600 dark:text-slate-400">
              Drop in your Google Maps iframe or Mapbox embed—this block is sized for responsive
              parity.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  )
}
