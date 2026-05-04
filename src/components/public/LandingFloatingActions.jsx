import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

const TAP = {
  hover: { scale: 1.08 },
  tap: { scale: 0.96 },
}

export function LandingFloatingActions() {
  return (
    <div className="pointer-events-none fixed bottom-6 right-4 z-[60] flex flex-col items-end gap-3 sm:right-8">
      <motion.a
        href="tel:+919876543210"
        {...TAP}
        className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/35 ring-4 ring-white/80 dark:bg-sky-600 dark:ring-slate-900/90"
        aria-label="Call Ewya"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/30 [animation-duration:2.8s]" />
        <Phone className="relative h-6 w-6" strokeWidth={2} />
      </motion.a>

      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        {...TAP}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/35 ring-4 ring-white/80 dark:bg-emerald-600 dark:ring-slate-900/90"
        aria-label="WhatsApp Ewya"
      >
        <MessageCircle className="relative h-6 w-6" strokeWidth={2} />
      </motion.a>

      <p className="pointer-events-none hidden max-w-[10rem] rounded-2xl border border-emerald-200/70 bg-emerald-50/95 px-3 py-2 text-[11px] font-medium text-emerald-900 shadow-sm sm:block dark:border-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-100">
        Prefer instant answers? Ping us—we reply fast.
      </p>
    </div>
  )
}
