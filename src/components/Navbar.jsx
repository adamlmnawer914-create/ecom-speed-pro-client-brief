import { motion } from 'framer-motion'
import { ArrowDownLeft, ShieldCheck } from 'lucide-react'

export default function Navbar({ t, progress, onGoAdmin }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#064E3B] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="9" height="5" rx="2.5" fill="#6EE7B7" />
              <rect x="4" y="12" width="16" height="5" rx="2.5" fill="#34D399" />
              <rect x="4" y="19" width="20" height="5" rx="2.5" fill="#FFFFFF" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-black tracking-tight text-[#0F172A] sm:text-[15px]">
              ECOM SPEED PRO
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#059669]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span>CLIENT BRIEF</span>
            </div>
          </div>
        </a>

        {/* Live Progress Indicator */}
        <div className="hidden items-center gap-3 rounded-full border border-emerald-200/80 bg-[#ECFDF5]/70 px-4 py-1.5 md:flex">
          <span className="text-xs font-semibold text-[#064E3B]">{t.navProgress}</span>
          <div className="h-2 w-28 overflow-hidden rounded-full bg-emerald-200/70">
            <motion.div
              className="h-full rounded-full bg-gradient-to-l from-[#064E3B] via-[#059669] to-[#10B981]"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <span className="min-w-[34px] text-end text-xs font-extrabold text-[#064E3B]">
            {progress}%
          </span>
        </div>

        {/* Admin Link + CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onGoAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-[#059669]/40 hover:bg-[#ECFDF5] hover:text-[#064E3B]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
            <span>{t.navAdmin}</span>
          </button>

          <a
            href="#service-selector"
            className="hidden items-center gap-1.5 rounded-full bg-[#064E3B] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#059669] sm:inline-flex"
          >
            <span>{t.navStart}</span>
            <ArrowDownLeft className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Hairline progress bar */}
      <div className="h-[2.5px] w-full bg-transparent">
        <motion.div
          className="h-full bg-gradient-to-l from-[#064E3B] via-[#059669] to-[#10B981]"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </header>
  )
}
