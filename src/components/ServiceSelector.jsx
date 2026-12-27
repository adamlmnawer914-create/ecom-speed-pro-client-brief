import { motion } from 'framer-motion'
import { ArrowDown, Check, Rocket, Sparkles, Zap } from 'lucide-react'
import { PACKAGES_META } from '../data/translations'

const accentConfig = {
  blue: {
    icon: Zap,
    color: '#2563EB',
    softBg: 'bg-[#EFF6FF]',
    borderActive: 'border-[#2563EB]',
    shadowActive: 'shadow-[0_20px_44px_-18px_rgba(37,99,235,0.38)]',
    badgeClass: 'bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]/20',
    btnActive: 'bg-[#2563EB] text-white',
    btnIdle: 'bg-slate-900 text-white hover:bg-[#2563EB]',
  },
  green: {
    icon: Sparkles,
    color: '#059669',
    softBg: 'bg-[#ECFDF5]',
    borderActive: 'border-[#059669]',
    shadowActive: 'shadow-[0_22px_50px_-18px_rgba(5,150,105,0.42)]',
    badgeClass: 'bg-[#059669] text-white border-transparent',
    btnActive: 'bg-[#059669] text-white',
    btnIdle: 'bg-[#059669] text-white hover:bg-[#047857]',
  },
  red: {
    icon: Rocket,
    color: '#DC2626',
    softBg: 'bg-[#FEF2F2]',
    borderActive: 'border-[#DC2626]',
    shadowActive: 'shadow-[0_20px_44px_-18px_rgba(220,38,38,0.34)]',
    badgeClass: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20',
    btnActive: 'bg-[#DC2626] text-white',
    btnIdle: 'bg-slate-900 text-white hover:bg-[#DC2626]',
  },
}

export default function ServiceSelector({ selectedPackage, setSelectedPackage, t }) {
  const orderedIds = ['basic', 'business', 'pro']

  const handleChoose = (id) => {
    setSelectedPackage(id)
    const formSection = document.getElementById('sec-client')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="service-selector" className="scroll-mt-24 pt-14">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold text-[#2563EB] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          {t.serviceSectionLabel}
        </span>
        <h2 className="mt-3 text-2xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
          {t.serviceSectionTitle}
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-500 sm:text-base">
          {t.serviceSectionDesc}
        </p>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {orderedIds.map((id, idx) => {
          const meta = PACKAGES_META[id]
          const pkgData = t.packages[id]
          const cfg = accentConfig[meta.accent]
          const Icon = cfg.icon
          const active = selectedPackage === id
          const savings = meta.originalPrice - meta.price

          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative flex flex-col rounded-[28px] border-2 bg-white p-6 transition-all duration-200 sm:p-7 ${
                active
                  ? `${cfg.borderActive} ${cfg.shadowActive} lg:-translate-y-1.5`
                  : meta.popular
                    ? 'border-[#059669]/40 shadow-[0_16px_38px_-20px_rgba(5,150,105,0.28)] hover:border-[#059669]'
                    : 'border-slate-200/90 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.12)] hover:border-slate-300'
              }`}
            >
              {/* Popular badge for BUSINESS */}
              {meta.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-3.5 py-1 text-[11px] font-black text-white shadow-md">
                    <Sparkles className="h-3 w-3" />
                    {t.popularBadge}
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${cfg.softBg}`}
                    style={{ color: cfg.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div
                      className="text-xl font-black tracking-tight"
                      style={{ color: cfg.color }}
                    >
                      {pkgData.name}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {pkgData.subtitle}
                    </div>
                  </div>
                </div>

                {/* Active checkmark */}
                {active && (
                  <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                    style={{ backgroundColor: cfg.color }}
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                )}
              </div>

              {/* Price block */}
              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-400 line-through">
                    {meta.originalPrice} {t.currency}
                  </span>
                  <span className="rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11px] font-extrabold text-[#DC2626]">
                    {t.saveLabel} {savings} {t.currency} (-{meta.discountPercent}%)
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-black tracking-tight text-[#0F172A]">
                    {meta.price}
                  </span>
                  <span className="text-base font-extrabold text-slate-600">
                    {t.currency}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/ MAD</span>
                </div>
              </div>

              {/* Features */}
              <ul className="mt-6 flex-1 space-y-3 text-sm font-semibold text-slate-700">
                {pkgData.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: cfg.color }}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Choose CTA Button */}
              <button
                type="button"
                onClick={() => handleChoose(id)}
                className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-black shadow-sm transition-all hover:-translate-y-0.5 ${
                  active ? cfg.btnActive : cfg.btnIdle
                }`}
              >
                {active ? (
                  <>
                    <Check className="h-4 w-4 stroke-[3]" />
                    <span>{t.selectedPackageBtn}</span>
                  </>
                ) : (
                  <>
                    <span>{t.selectPackageBtn}</span>
                    <ArrowDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
