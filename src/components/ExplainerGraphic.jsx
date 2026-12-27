import { motion } from 'framer-motion'
import { Check, MessageCircle, ShoppingBag, Sparkles, Image as ImageIcon } from 'lucide-react'

/**
 * Bespoke Minimalist Explainer Motion Graphics illustration
 * Styled in clean editorial vector cards with Red, Blue, and Green accents.
 */
export default function ExplainerGraphic({ lang }) {
  const isAr = lang === 'ar'

  return (
    <div className="relative mx-auto w-full max-w-[500px] select-none py-4">
      {/* Ambient soft tri-color glow halos */}
      <div className="pointer-events-none absolute -top-6 left-4 h-40 w-40 rounded-full bg-[#2563EB]/12 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-2 h-44 w-44 rounded-full bg-[#10B981]/14 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-4 left-16 h-36 w-36 rounded-full bg-[#DC2626]/10 blur-3xl" />

      {/* Connecting SVG dashed motion paths */}
      <svg
        viewBox="0 0 460 390"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M95 72 C170 28, 285 28, 365 92"
          stroke="#2563EB"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        />
        <path
          d="M368 156 C410 218, 385 282, 308 320"
          stroke="#059669"
          strokeOpacity="0.34"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        />
        <path
          d="M148 315 C78 278, 50 205, 84 128"
          stroke="#DC2626"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        />
        {/* Crisp geometric nodes */}
        <circle cx="95" cy="72" r="5" fill="#2563EB" />
        <circle cx="365" cy="92" r="5" fill="#059669" />
        <circle cx="148" cy="315" r="5" fill="#DC2626" />
      </svg>

      {/* Main Explainer Canvas Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-[92%] rounded-[28px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:p-6"
      >
        {/* Minimalist browser chrome bar */}
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" />
          </div>
          <div className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-500 border border-slate-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            BRIEF.ECOMSPEEDPRO
          </div>
        </div>

        {/* Service Mode Pills Preview */}
        <div className="mb-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-[#2563EB]/25 bg-[#EFF6FF] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Check className="h-3 w-3" />
              </span>
            </div>
            <div className="text-xs font-bold text-[#0F172A]">
              {isAr ? 'صفحة هبوط' : 'Landing Page'}
            </div>
            <div className="mt-1 h-1.5 w-14 rounded-full bg-[#2563EB]/25" />
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white text-[#DC2626] border border-slate-200">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <span className="h-2 w-2 rounded-full bg-slate-300" />
            </div>
            <div className="text-xs font-bold text-slate-700">
              {isAr ? 'متجر إلكتروني' : 'E-commerce'}
            </div>
            <div className="mt-1 h-1.5 w-12 rounded-full bg-slate-200" />
          </div>
        </div>

        {/* Animated Explainer Checklist Bars */}
        <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5">
          {[
            {
              color: '#2563EB',
              bg: '#EFF6FF',
              label: isAr ? 'المنتجات والأسعار والتخفيضات' : 'Produits, prix & remises',
              width: '92%',
              delay: 0.25,
            },
            {
              color: '#DC2626',
              bg: '#FEF2F2',
              label: isAr ? 'الألوان والهوية البصرية' : 'Couleurs & identité visuelle',
              width: '78%',
              delay: 0.4,
            },
            {
              color: '#059669',
              bg: '#ECFDF5',
              label: isAr ? 'التوصيل وطرق الدفع' : 'Livraison & modes de paiement',
              width: '86%',
              delay: 0.55,
            },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                <span className="flex items-center gap-2">
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  {item.label}
                </span>
                <span style={{ color: item.color }}>✓</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: item.width }}
                  transition={{ duration: 0.9, delay: item.delay, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom mini action preview */}
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#059669] px-4 py-2.5 text-white shadow-[0_10px_25px_-8px_rgba(5,150,105,0.55)]">
          <div className="flex items-center gap-2 text-xs font-bold">
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? 'رسالة منظمة عبر واتساب' : 'Brief structuré WhatsApp'}</span>
          </div>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
            100%
          </span>
        </div>
      </motion.div>

      {/* Floating Badge 1: Images & Logo Ready (Red Accent) */}
      <motion.div
        initial={{ opacity: 0, x: isAr ? 20 : -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className={`animate-float-slow absolute bottom-8 z-20 flex items-center gap-2.5 rounded-2xl border border-[#DC2626]/20 bg-white px-3.5 py-2.5 shadow-[0_16px_36px_-12px_rgba(220,38,38,0.22)] ${
          isAr ? '-left-1 sm:-left-4' : '-right-1 sm:-right-4'
        }`}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
          <ImageIcon className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <div className="text-[11px] font-extrabold text-[#0F172A]">
            {isAr ? 'إرسال منفصل للصور' : 'Envoi photos séparé'}
          </div>
          <div className="text-[10px] font-medium text-slate-500">
            {isAr ? 'ZIP + رابط + واتساب' : 'ZIP + Lien + WhatsApp'}
          </div>
        </div>
      </motion.div>

      {/* Floating Badge 2: Instant Structured Brief (Blue Accent) */}
      <motion.div
        initial={{ opacity: 0, x: isAr ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.65, duration: 0.6 }}
        className={`animate-float-reverse absolute -top-1 z-20 flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1.5 shadow-[0_14px_30px_-10px_rgba(37,99,235,0.22)] ${
          isAr ? '-right-1 sm:-right-3' : '-left-1 sm:-left-3'
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
        <span className="text-[11px] font-extrabold text-[#0F172A]">
          {isAr ? 'عربي RTL • فرنسي LTR' : 'FR LTR • AR RTL'}
        </span>
      </motion.div>
    </div>
  )
}
