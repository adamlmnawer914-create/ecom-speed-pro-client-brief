import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import JSZip from 'jszip'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  MessageCircle,
  X,
} from 'lucide-react'
import {
  buildMediaCaption,
  getWhatsAppUrl,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp'

export default function ReviewModal({
  open,
  onClose,
  message,
  t,
  lang,
  form,
  service,
  logoFile,
  productImages,
}) {
  const [copied, setCopied] = useState(false)
  const [isZipping, setIsZipping] = useState(false)
  const hasMedia = productImages.length > 0 || !!logoFile

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleOpenWhatsApp = () => {
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  const handleOpenMediaWhatsApp = () => {
    const caption = buildMediaCaption({ form, service, lang, logoFile, productImages })
    window.open(getWhatsAppUrl(caption), '_blank', 'noopener,noreferrer')
  }

  const handleZip = async () => {
    if (!hasMedia) return
    setIsZipping(true)
    try {
      const zip = new JSZip()
      const brandSlug = (form.businessName || form.fullName || 'ecom-speed-pro-brief')
        .trim()
        .replace(/[^\p{L}\p{N}_-]+/gu, '-')

      if (logoFile) {
        zip.file(`01-LOGO/${logoFile.name}`, logoFile)
      }
      productImages.forEach((item, idx) => {
        const folder = item.productTag
          ? `02-PRODUCTS/${item.productTag.trim().replace(/[^\p{L}\p{N}_-]+/gu, '-')}`
          : '02-PRODUCTS'
        zip.file(`${folder}/${String(idx + 1).padStart(2, '0')}-${item.file.name}`, item.file)
      })
      zip.file(
        'INFO.txt',
        buildMediaCaption({ form, service, lang, logoFile, productImages })
      )
      const blob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${brandSlug}-MEDIA.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } finally {
      setIsZipping(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
              <div>
                <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  {WHATSAPP_DISPLAY}
                </div>
                <h3 className="text-lg font-black text-[#0F172A] sm:text-xl">
                  {t.modalTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{t.modalSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-[#0F172A]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Step 1: Text Brief */}
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-extrabold text-[#059669]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669] text-[10px] text-white">
                    1
                  </span>
                  {t.modalStep1}
                </div>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-800">
                  {message}
                </pre>

                <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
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
              </div>

              {/* Step 2: Separate Images & Logo Sending */}
              <div className="rounded-2xl border border-[#DC2626]/20 bg-[#FEF2F2]/60 p-4">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-extrabold text-[#DC2626]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626] text-[10px] text-white">
                    2
                  </span>
                  {t.modalStep2}
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {hasMedia ? t.modalStep2DescWithFiles : t.modalStep2DescNoFiles}
                </p>

                <div className="mt-3 flex flex-wrap gap-2.5">
                  {hasMedia && (
                    <button
                      type="button"
                      onClick={handleZip}
                      disabled={isZipping}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
                    >
                      {isZipping ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Download className="h-3.5 w-3.5" />
                      )}
                      <span>{t.downloadZipBtn}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleOpenMediaWhatsApp}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#059669]/30 bg-white px-4 py-2.5 text-xs font-extrabold text-[#059669] transition hover:bg-[#ECFDF5]"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>{t.openWaImagesBtn}</span>
                  </button>
                </div>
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
