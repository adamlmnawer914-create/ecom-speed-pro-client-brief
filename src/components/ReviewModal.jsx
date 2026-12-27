import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react'
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'

export default function ReviewModal({
  open,
  onClose,
  message,
  orderCode,
  t,
}) {
  const [copied, setCopied] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleCopyCode = async () => {
    if (!orderCode) return
    await navigator.clipboard.writeText(orderCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const handleOpenWhatsApp = () => {
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/55 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-emerald-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-emerald-100 bg-[#ECFDF5]/60 px-6 py-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-sm">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#064E3B] sm:text-xl">
                    {t.modalTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-emerald-900/75">
                    {t.modalSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-200 bg-white text-slate-500 transition hover:text-[#064E3B]"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {orderCode && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#10B981]/30 bg-[#ECFDF5] px-4 py-3.5">
                  <div>
                    <div className="text-[11px] font-bold text-[#059669]">
                      {t.modalRefLabel}
                    </div>
                    <div
                      className="font-mono text-xl font-black tracking-wider text-[#064E3B]"
                      dir="ltr"
                    >
                      {orderCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#059669]/25 bg-white px-3.5 py-2 text-xs font-bold text-[#064E3B] transition hover:bg-emerald-50"
                  >
                    {copiedCode ? (
                      <Check className="h-3.5 w-3.5 text-[#059669]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedCode ? 'تم النسخ' : 'نسخ الرقم'}</span>
                  </button>
                </div>
              )}

              <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-800">
                {message}
              </pre>

              <p className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-slate-600">
                {t.modalNote}
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#059669] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(5,150,105,0.6)] transition hover:bg-[#047857]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.modalOpenWa}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#059669]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copied ? t.copiedBtn : t.modalCopyMsg}</span>
                </button>
              </div>
              <div className="text-center text-[11px] font-semibold text-slate-400" dir="ltr">
                WhatsApp: {WHATSAPP_DISPLAY}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl px-4 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-200/70 hover:text-[#0F172A]"
              >
                {t.modalClose}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
