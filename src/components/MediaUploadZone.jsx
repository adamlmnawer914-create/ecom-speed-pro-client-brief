import { useRef, useState } from 'react'
import JSZip from 'jszip'
import {
  Check,
  Download,
  ImagePlus,
  Link2,
  Loader2,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'

function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function MediaUploadZone({
  t,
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

  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList || []).filter((file) => {
      if (!file.type.startsWith('image/')) return false
      return file.size <= 4 * 1024 * 1024
    })
    if (!incoming.length) return

    const mapped = incoming.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      preview: URL.createObjectURL(file),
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
      const brandSlug = (form.businessName || form.fullName || 'ecom-speed-pro-lp')
        .trim()
        .replace(/[^\p{L}\p{N}_-]+/gu, '-')

      if (logoFile) {
        zip.file(`01-LOGO/${logoFile.name}`, logoFile)
      }
      productImages.forEach((item, idx) => {
        const padded = String(idx + 1).padStart(2, '0')
        zip.file(`02-MEDIA/${padded}-${item.file.name}`, item.file)
      })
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

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#10B981]/25 bg-[#ECFDF5]/80 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-white">
            <ImagePlus className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-[#064E3B]">{t.mediaImportantTitle}</h4>
            <p className="mt-1 text-xs leading-relaxed text-emerald-950/75">
              {t.mediaImportantDesc}
            </p>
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
            : 'border-slate-300 bg-slate-50/70 hover:border-[#059669] hover:bg-[#ECFDF5]/40'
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
            isDragging
              ? 'bg-[#059669] text-white'
              : 'border border-slate-200 bg-white text-[#059669] shadow-sm'
          }`}
        >
          <UploadCloud className="h-7 w-7" />
        </div>
        <p className="text-sm font-extrabold text-[#0F172A]">{t.dropzoneTitle}</p>
        <p className="mt-1 text-xs font-medium text-slate-500">{t.dropzoneHint}</p>
      </div>

      {/* Uploaded Images Grid */}
      {(productImages.length > 0 || logoFile) && (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-3 py-1 text-[#059669]">
                {productImages.length} {t.uploadedCount}
                {logoFile ? ' + الشعار' : ''}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                {t.totalSize}: {formatBytes(totalBytes)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={isZipping}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-white disabled:opacity-60"
              >
                {isZipping ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span>{isZipping ? t.zippingBtn : t.downloadZipBtn}</span>
              </button>
              {productImages.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#DC2626] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.clearImagesBtn}
                </button>
              )}
            </div>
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
                      aria-label="حذف الصورة"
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
                  </div>
                </div>
              ))}
            </div>
          )}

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
          <Link2 className="h-4 w-4 text-[#059669]" />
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
