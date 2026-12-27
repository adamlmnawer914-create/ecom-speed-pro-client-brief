import { motion } from 'framer-motion'
import { Check, MessageCircle, Rocket, Sparkles, Image as ImageIcon, Zap } from 'lucide-react'

/**
 * Bespoke Minimalist Explainer Motion Graphics illustration
 * Exclusively showcasing Landing Page Design & Packages (BASIC / BUSINESS / PRO).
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
            LANDING PAGE STUDIO
          </div>
        </div>

        {/* 3 Landing Page Packages Mini Preview */}
        <div className="mb-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-[#2563EB]/20 bg-[#EFF6FF] p-2.5 text-center">
            <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#2563EB] text-white">
              <Zap className="h-3 w-3" />
            </div>
            <div className="text-[10px] font-black text-[#2563EB]">BASIC</div>
            <div className="mt-0.5 text-[11px] font-black text-[#0F172A]">489 DH</div>
          </div>

          <div className="relative rounded-2xl border-2 border-[#059669] bg-[#ECFDF5] p-2.5 text-center shadow-sm">
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#059669] px-1.5 py-0.5 text-[8px] font-black text-white whitespace-nowrap">
              {isAr ? 'الأكثر طلباً' : 'TOP'}
            </span>
            <div className="mx-auto mb-1.5 mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#059669] text-white">
              <Sparkles className="h-3 w-3" />
            </div>
            <div className="text-[10px] font-black text-[#059669]">BUSINESS</div>
            <div className="mt-0.5 text-[11px] font-black text-[#0F172A]">949 DH</div>
          </div>

          <div className="rounded-2xl border border-[#DC2626]/20 bg-[#FEF2F2] p-2.5 text-center">
            <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#DC2626] text-white">
              <Rocket className="h-3 w-3" />
            </div>
            <div className="text-[10px] font-black text-[#DC2626]">PRO</div>
            <div className="mt-0.5 text-[11px] font-black text-[#0F172A]">1499 DH</div>
          </div>
        </div>

        {/* Animated Landing Page Conversion Bars */}
        <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5">
          {[
            {
              color: '#2563EB',
              bg: '#EFF6FF',
              label: isAr ? 'تصميم متجاوب وسريع للهاتف' : 'Design mobile ultra-rapide',
              width: '96%',
              delay: 0.25,
            },
            {
              color: '#DC2626',
              bg: '#FEF2F2',
              label: isAr ? 'أقسام تسويقية عالية التحويل' : 'Sections haute conversion',
              width: '88%',
              delay: 0.4,
            },
            {
              color: '#059669',
              bg: '#ECFDF5',
              label: isAr ? 'نموذج طلب + واتساب مباشر' : 'Commande directe & WhatsApp',
              width: '92%',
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
            <span>{isAr ? 'اطلب صفحتك عبر واتساب' : 'Commander sur WhatsApp'}</span>
          </div>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
            MAD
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
            {isAr ? 'إرسال منفصل للصور' : 'Envoi photos dédié'}
          </div>
          <div className="text-[10px] font-medium text-slate-500">
            {isAr ? 'ZIP + رابط + واتساب' : 'ZIP + Lien + WhatsApp'}
          </div>
        </div>
      </motion.div>

      {/* Floating Badge 2: Morocco MAD (Blue Accent) */}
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
          {isAr ? 'المغرب • بالدرهم MAD' : 'Maroc • Tarifs MAD'}
        </span>
      </motion.div>
    </div>
  )
}
