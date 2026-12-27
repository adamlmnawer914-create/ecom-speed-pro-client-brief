import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowDownRight, Globe2 } from 'lucide-react'

export default function Navbar({ lang, setLang, t, progress }) {
  const isAr = lang === 'ar'
  const ArrowIcon = isAr ? ArrowDownLeft : ArrowDownRight

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F172A] shadow-sm transition-transform duration-200 group-hover:scale-105">
            {/* Minimalist tri-color mark: Red, Blue, Green */}
            <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="9" height="5" rx="2.5" fill="#EF4444" />
              <rect x="4" y="12" width="16" height="5" rx="2.5" fill="#3B82F6" />
              <rect x="4" y="19" width="20" height="5" rx="2.5" fill="#10B981" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 text-sm font-black tracking-tight text-[#0F172A] sm:text-[15px]">
              <span>ECOM SPEED PRO</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span>CLIENT BRIEF</span>
            </div>
          </div>
        </a>

        {/* Live Progress Indicator (Desktop) */}
        <div className="hidden items-center gap-3 rounded-full border border-slate-200/80 bg-slate-50/90 px-4 py-1.5 md:flex">
          <span className="text-xs font-semibold text-slate-600">{t.navProgress}</span>
          <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200/80">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#DC2626] to-[#059669]"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <span className="min-w-[34px] text-end text-xs font-extrabold text-[#0F172A]">
            {progress}%
          </span>
        </div>

        {/* Language Toggle & CTA */}
        <div className="flex items-center gap-2.5">
          <div
            className="relative flex items-center rounded-full border border-slate-200 bg-slate-100/90 p-1"
            role="group"
            aria-label="Language switcher"
          >
            <Globe2 className="mx-1.5 hidden h-3.5 w-3.5 text-slate-500 sm:block" />
            {['ar', 'fr'].map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    active ? 'text-[#0F172A]' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="langPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                    />
                  )}
                  {code === 'ar' ? 'العربية' : 'FR'}
                </button>
              )
            })}
          </div>

          <a
            href="#service-selector"
            className="hidden items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#2563EB] sm:inline-flex"
          >
            <span>{t.navStart}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Subtle hairline progress bar at bottom of navbar */}
      <div className="h-[2.5px] w-full bg-transparent">
        <motion.div
          className="h-full bg-gradient-to-r from-[#2563EB] via-[#DC2626] to-[#059669]"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </header>
  )
}
