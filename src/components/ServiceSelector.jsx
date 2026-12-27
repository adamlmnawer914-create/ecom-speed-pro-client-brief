import { motion } from 'framer-motion'
import { Check, ShoppingBag, Sparkles } from 'lucide-react'

export default function ServiceSelector({ service, setService, t }) {
  const options = [
    {
      id: 'landing',
      icon: Sparkles,
      accent: '#2563EB',
      softBg: 'bg-[#EFF6FF]',
      borderActive: 'border-[#2563EB]',
      shadowActive: 'shadow-[0_18px_40px_-18px_rgba(37,99,235,0.38)]',
      badgeClass: 'bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]/20',
      checkClass: 'bg-[#2563EB]',
      data: t.services.landing,
    },
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      accent: '#DC2626',
      softBg: 'bg-[#FEF2F2]',
      borderActive: 'border-[#DC2626]',
      shadowActive: 'shadow-[0_18px_40px_-18px_rgba(220,38,38,0.32)]',
      badgeClass: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20',
      checkClass: 'bg-[#DC2626]',
      data: t.services.ecommerce,
    },
  ]

  return (
    <section id="service-selector" className="scroll-mt-24 pt-14">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-extrabold text-slate-600 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          {t.serviceSectionLabel}
        </span>
        <h2 className="mt-3 text-2xl font-black tracking-tight text-[#0F172A] sm:text-3xl">
          {t.serviceSectionTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-500 sm:text-base">{t.serviceSectionDesc}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {options.map((opt) => {
          const active = service === opt.id
          const Icon = opt.icon

          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => setService(opt.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className={`group relative flex cursor-pointer flex-col rounded-[26px] border-2 bg-white p-6 text-start transition-all duration-200 sm:p-7 ${
                active
                  ? `${opt.borderActive} ${opt.shadowActive}`
                  : 'border-slate-200/90 hover:border-slate-300 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.1)]'
              }`}
              aria-pressed={active}
            >
              <div className="flex w-full items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${opt.softBg}`}
                    style={{ color: opt.accent }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0F172A]">{opt.data.title}</div>
                    <div className="text-xs font-bold tracking-wide text-slate-400">
                      {opt.data.subtitle}
                    </div>
                  </div>
                </div>

                {/* Animated radio check */}
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                    active
                      ? `${opt.checkClass} border-transparent text-white`
                      : 'border-slate-300 bg-slate-50 text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
              </div>

              <div className="mt-4">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${opt.badgeClass}`}
                >
                  {opt.data.badge}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{opt.data.desc}</p>

              <ul className="mt-5 grid gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 sm:grid-cols-1">
                {opt.data.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: active ? opt.accent : '#94a3b8' }}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
