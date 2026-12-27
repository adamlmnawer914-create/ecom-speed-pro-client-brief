import { useRef, useState } from 'react'
import JSZip from 'jszip'
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  Link2,
  Loader2,
  MessageCircle,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'
import { buildMediaCaption, getWhatsAppUrl } from '../utils/whatsapp'

function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function MediaUploadZone({
  t,
  lang,
  service,
  form,
  setField,
  logoFile,
  productImages,
  setProductImages,
}) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isZipping, setIsZipping] = useState(false)
  const [zipDone, setZipDone] = useState(false)
  const [copiedCaption, setCopiedCaption] = useState(false)

  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList || []).filter((file) =>
      file.type.startsWith('image/')
    )
    if (!incoming.length) return

    const mapped = incoming.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      preview: URL.createObjectURL(file),
      productTag:
        service === 'landing'
          ? form.singleProduct?.name || ''
          : form.products?.[0]?.name || '',
    }))
    setProductImages((prev) => [...prev, ...mapped])
    setZipDone(false)
  }

  const removeImage = (id) => {
    setProductImages((prev) => {
      const target = prev.find((i) => i.id === id)
      if (target?.preview) URL.revokeObjectURL(target.preview)
      return prev.filter((i) => i.id !== id)
    })
  }

  const updateTag = (id, productTag) => {
    setProductImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, productTag } : img))
    )
  }

  const clearAll = () => {
    productImages.forEach((img) => {
      if (img.preview) URL.revokeObjectURL(img.preview)
    })
    setProductImages([])
    setZipDone(false)
  }

  const totalBytes =
    productImages.reduce((acc, item) => acc + (item.file?.size || 0), 0) +
    (logoFile?.size || 0)

  const handleDownloadZip = async () => {
    if (!productImages.length && !logoFile) return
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
        const padded = String(idx + 1).padStart(2, '0')
        zip.file(`${folder}/${padded}-${item.file.name}`, item.file)
      })

      const readme = buildMediaCaption({ form, service, lang, logoFile, productImages })
      zip.file('INFO.txt', readme)

      const blob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${brandSlug}-MEDIA.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      setZipDone(true)
    } finally {
      setIsZipping(false)
    }
  }

  const handleCopyCaption = async () => {
    const text = buildMediaCaption({ form, service, lang, logoFile, productImages })
    await navigator.clipboard.writeText(text)
    setCopiedCaption(true)
    setTimeout(() => setCopiedCaption(false), 2400)
  }

  const handleOpenWhatsAppImages = () => {
    const text = buildMediaCaption({ form, service, lang, logoFile, productImages })
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }

  const productTagChoices =
    service === 'ecommerce'
      ? (form.products || []).map((p) => p.name).filter(Boolean)
      : [form.singleProduct?.name].filter(Boolean)

  return (
    <div className="space-y-5">
      {/* Explainer Callout: Why there is a dedicated separate mechanism */}
      <div className="rounded-2xl border border-[#2563EB]/20 bg-[#EFF6FF]/75 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
            <ImagePlus className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-[#0F172A]">{t.mediaImportantTitle}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {t.mediaImportantDesc}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#2563EB] border border-[#2563EB]/15">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                {t.mediaWay1}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#059669] border border-[#059669]/15">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                {t.mediaWay2}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#DC2626] border border-[#DC2626]/15">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                {t.mediaWay3}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Drag & Drop Uploader */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        className={`group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition-all ${
          isDragging
            ? 'border-[#059669] bg-[#ECFDF5]'
            : 'border-slate-300 bg-slate-50/70 hover:border-[#2563EB] hover:bg-[#EFF6FF]/40'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
        <div
          className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${
            isDragging ? 'bg-[#059669] text-white' : 'bg-white text-[#2563EB] shadow-sm border border-slate-200'
          }`}
        >
          <UploadCloud className="h-7 w-7" />
        </div>
        <p className="text-sm font-extrabold text-[#0F172A]">{t.dropzoneTitle}</p>
        <p className="mt-1 text-xs font-medium text-slate-500">{t.dropzoneHint}</p>
      </div>

      {/* Uploaded Images Grid & Summary */}
      {(productImages.length > 0 || logoFile) && (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-[#059669] border border-[#059669]/20">
                {productImages.length} {t.uploadedCount}
                {logoFile ? ` + Logo` : ''}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                {t.totalSize}: {formatBytes(totalBytes)}
              </span>
            </div>

            {productImages.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#DC2626] hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t.clearImagesBtn}
              </button>
            )}
          </div>

          {productImages.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {productImages.map((img) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={img.preview}
                      alt={img.file.name}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#0F172A]/80 text-white backdrop-blur-sm transition hover:bg-[#DC2626]"
                      aria-label="Remove image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-2.5">
                    <div className="truncate text-xs font-bold text-[#0F172A]">
                      {img.file.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {formatBytes(img.file.size)}
                    </div>
                    {productTagChoices.length > 0 && (
                      <select
                        value={img.productTag}
                        onChange={(e) => updateTag(img.id, e.target.value)}
                        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 outline-none focus:border-[#2563EB]"
                      >
                        <option value="">{t.generalImage}</option>
                        {productTagChoices.map((name, idx) => (
                          <option key={idx} value={name}>
                            {name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Dedicated Action Buttons to Send Media Separately */}
          <div className="grid gap-2.5 pt-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:opacity-60"
            >
              {isZipping ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>{isZipping ? t.zippingBtn : t.downloadZipBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenWhatsAppImages}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#059669] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#047857]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.openWaImagesBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyCaption}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-extrabold text-slate-700 transition hover:bg-slate-50"
            >
              {copiedCaption ? (
                <Check className="h-4 w-4 text-[#059669]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copiedCaption ? t.copiedBtn : t.copyCaptionBtn}</span>
            </button>
          </div>

          {zipDone && (
            <div className="flex items-center gap-2 rounded-xl border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-bold text-[#059669]">
              <Check className="h-4 w-4 shrink-0" />
              <span>{t.zipSuccess}</span>
            </div>
          )}
        </div>
      )}

      {/* Optional External Cloud Link */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Link2 className="h-4 w-4 text-[#DC2626]" />
          <span>{t.mediaLinkLabel}</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
            {t.optionalTag}
          </span>
        </label>
        <input
          type="url"
          dir="ltr"
          value={form.mediaLink}
          onChange={(e) => setField('mediaLink', e.target.value)}
          placeholder={t.mediaLinkPh}
          className="brief-input text-start"
        />
      </div>
    </div>
  )
}
