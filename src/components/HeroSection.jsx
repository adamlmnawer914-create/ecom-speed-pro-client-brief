import { motion } from 'framer-motion'
import { ArrowDown, Layers, MessageCircle, PenLine, Sparkles } from 'lucide-react'
import ExplainerGraphic from './ExplainerGraphic'

const stepStyles = {
  blue: {
    ring: 'border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB]',
    badge: 'text-[#2563EB]',
    bar: 'bg-[#2563EB]',
    Icon: Layers,
  },
  red: {
    ring: 'border-[#DC2626]/20 bg-[#FEF2F2] text-[#DC2626]',
    badge: 'text-[#DC2626]',
    bar: 'bg-[#DC2626]',
    Icon: PenLine,
  },
  green: {
    ring: 'border-[#059669]/20 bg-[#ECFDF5] text-[#059669]',
    badge: 'text-[#059669]',
    bar: 'bg-[#059669]',
    Icon: MessageCircle,
  },
}

export default function HeroSection({ lang, t }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/70 bg-white">
      {/* Subtle Explainer Grid Backdrop */}
      <div className="explainer-grid pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-bold text-[#059669]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.2] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[52px]">
              {t.heroTitleTop}{' '}
              <span className="relative inline-block text-[#2563EB]">
                {t.heroTitleAccent}
                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C68 3 195 2 277 9"
                    stroke="#DC2626"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.heroDesc}
            </p>

            {/* Tri-color quick highlights */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1 text-[#2563EB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                {lang === 'ar' ? 'تصميم مخصص وسريع للهاتف' : 'Design mobile ultra-rapide'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC2626]/20 bg-[#FEF2F2] px-3 py-1 text-[#DC2626]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                {lang === 'ar' ? '3 باقات واضحة: BASIC / BUSINESS / PRO' : '3 packs : BASIC / BUSINESS / PRO'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-3 py-1 text-[#059669]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                {lang === 'ar' ? 'طلب فوري عبر واتساب' : 'Commande directe WhatsApp'}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#service-selector"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#0F172A] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-10px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#2563EB]"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <span>{t.heroCtaSecondary}</span>
              </a>
            </div>
          </motion.div>

          {/* Motion Graphic Explainer Column */}
          <div className="lg:col-span-6">
            <ExplainerGraphic lang={lang} />
          </div>
        </div>

        {/* 3-Step Explainer Strip */}
        <div id="how-it-works" className="mt-16 scroll-mt-24">
          <div className="mb-8 text-center">
            <h2 className="text-xl font-black tracking-tight text-[#0F172A] sm:text-2xl">
              {t.howTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">{t.howSubtitle}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.howSteps.map((step, i) => {
              const style = stepStyles[step.color]
              const StepIcon = style.Icon
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.16)]"
                >
                  <div className={`mb-4 flex items-center justify-between`}>
                    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${style.ring}`}>
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <span className={`text-2xl font-black tracking-tight opacity-25 ${style.badge}`}>
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F172A]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  <div className={`mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-20 ${style.bar}`} />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
