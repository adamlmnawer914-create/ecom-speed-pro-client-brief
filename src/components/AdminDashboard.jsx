import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Filter,
  Image as ImageIcon,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  ACTIVITY_TYPES,
  ORDER_STATUSES,
  PAYMENT_LABELS,
  SERVICE_MODES,
} from '../data/constants'
import { PACKAGES_META } from '../data/translations'

function formatDateAr(iso) {
  if (!iso) return '-'
  try {
    return new Intl.DateTimeFormat('ar-MA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return String(iso).slice(0, 16)
  }
}

function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function StatusBadge({ status }) {
  const st = ORDER_STATUSES[status] || ORDER_STATUSES.new
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold whitespace-nowrap ${st.bg} ${st.text} ${st.border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
      <span>{st.label}</span>
    </span>
  )
}

function LoginView({ onSuccess, onBackHome }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!password.trim()) {
      setError('يرجى إدخال كلمة مرور الإدارة.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'كلمة المرور غير صحيحة.')
        return
      }
      onSuccess()
    } catch {
      setError('تعذر الاتصال بالخادم حالياً.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="explainer-grid flex min-h-screen items-center justify-center bg-[#F6F9FC] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_60px_-22px_rgba(15,23,42,0.18)]"
      >
        <div className="h-2 w-full bg-gradient-to-l from-[#2563EB] via-[#DC2626] to-[#059669]" />
        <div className="p-7 sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F172A] shadow-md">
              <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
                <rect x="4" y="5" width="9" height="5" rx="2.5" fill="#EF4444" />
                <rect x="4" y="12" width="16" height="5" rx="2.5" fill="#3B82F6" />
                <rect x="4" y="19" width="20" height="5" rx="2.5" fill="#10B981" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-[#0F172A]">
              لوحة تحكم الإدارة
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              ECOM SPEED PRO CLIENT BRIEF — مساحة محمية ومخصصة لإدارة طلبات العملاء
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-[#0F172A]">
                كلمة مرور الإدارة
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#2563EB]/70" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="أدخل كلمة المرور الخاصة بك"
                  className="brief-input pr-10"
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#DC2626]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-5 py-3.5 text-sm font-black text-white shadow-sm transition hover:bg-[#2563EB] disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>جاري التحقق...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>تسجيل الدخول إلى لوحة التحكم</span>
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={onBackHome}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#2563EB]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>العودة إلى نموذج استقبال الطلبات</span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function DetailRow({ label, value, mono = false }) {
  if (!value) return null
  return (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2.5">
      <div className="text-[11px] font-bold text-slate-500">{label}</div>
      <div
        className={`mt-0.5 whitespace-pre-wrap text-sm font-semibold text-[#0F172A] ${
          mono ? 'font-mono text-xs' : ''
        }`}
        dir={mono ? 'ltr' : undefined}
      >
        {value}
      </div>
    </div>
  )
}

function OrderDetailView({ orderId, onBack, onUpdated }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)
  const [attachments, setAttachments] = useState([])
  const [logs, setLogs] = useState([])
  const [status, setStatus] = useState('new')
  const [adminNotes, setAdminNotes] = useState('')
  const [statusNote, setStatusNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')
  const [previewImg, setPreviewImg] = useState(null)

  const loadOrder = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`)
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'تعذر تحميل تفاصيل الطلب.')
        return
      }
      setOrder(data.order)
      setAttachments(data.attachments || [])
      setLogs(data.logs || [])
      setStatus(data.order.status)
      setAdminNotes(data.order.admin_notes || '')
    } catch {
      setError('حدث خطأ أثناء الاتصال بالخادم.')
    } finally {
      setLoading(false)
    }
  }, [orderId])

  useEffect(() => {
    loadOrder()
  }, [loadOrder])

  const handleSave = async () => {
    setSaving(true)
    setSaveMsg('')
    setError('')
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          admin_notes: adminNotes,
          status_note: statusNote.trim() || undefined,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'تعذر حفظ التعديلات.')
        return
      }
      setOrder(data.order)
      setLogs(data.logs || [])
      setStatusNote('')
      setSaveMsg('تم حفظ حالة الطلب والملاحظات الداخلية بنجاح.')
      onUpdated()
    } catch {
      setError('تعذر الاتصال بالخادم.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-emerald-100 bg-white">
        <Loader2 className="h-7 w-7 animate-spin text-[#059669]" />
      </div>
    )
  }

  if (error && !order) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm font-bold text-red-700">{error}</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-700 border border-slate-200"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة لقائمة الطلبات</span>
        </button>
      </div>
    )
  }

  const p = order.payload_json || {}
  const includesProducts =
    order.activity_type === 'products' || order.activity_type === 'both'
  const includesServices =
    order.activity_type === 'services' || order.activity_type === 'both'
  const pkgMeta = PACKAGES_META[order.package_id] || {
    name: order.package_id?.toUpperCase() || '-',
    price: order.package_price,
  }
  const colors = p.colors || {}
  const waClean = String(order.whatsapp || '').replace(/\D/g, '')

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-3.5 py-2 text-xs font-extrabold text-[#2563EB] transition hover:bg-blue-100"
          >
            <ArrowRight className="h-4 w-4" />
            <span>قائمة الطلبات</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-black text-[#0F172A]" dir="ltr">
                {order.order_code}
              </span>
              <StatusBadge status={order.status} />
            </div>
            <div className="text-xs font-semibold text-slate-500">
              تاريخ الاستلام: {formatDateAr(order.created_at)}
            </div>
          </div>
        </div>

        <a
          href={`https://wa.me/${waClean}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#047857]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>مراسلة العميل عبر واتساب</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-80" />
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Details Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Client & Brand */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="h-1.5 w-full bg-[#2563EB]" />
            <div className="p-5 sm:p-6">
            <h3 className="mb-4 text-base font-black text-[#2563EB]">
              1. المعلومات الشخصية والتجارية
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <DetailRow label="الاسم الكامل" value={order.full_name} />
              <DetailRow label="اسم النشاط التجاري" value={order.business_name} />
              <DetailRow label="رقم واتساب" value={order.whatsapp} mono />
              <DetailRow
                label="طبيعة النشاط"
                value={ACTIVITY_TYPES[order.activity_type]?.label || order.activity_type}
              />
              <DetailRow
                label="الباقة المختارة"
                value={`${pkgMeta.name} — ${order.package_price} درهم`}
              />
              <DetailRow
                label="لغة صفحة الهبوط"
                value={p.landingPageLanguage || 'اللهجة المغربية'}
              />
              <DetailRow
                label="حالة الشعار"
                value={
                  p.hasLogo === 'have'
                    ? 'تم إرفاق الشعار'
                    : p.hasLogo === 'no'
                      ? 'لا يوجد شعار حالياً'
                      : 'سيُرسل لاحقاً'
                }
              />
              <DetailRow label="ملاحظات الشعار" value={p.logoNotes} />
            </div>
            </div>
          </div>

          {/* Products Section (Only when relevant) */}
          {includesProducts && p.singleProduct && (
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <div className="h-1.5 w-full bg-[#DC2626]" />
              <div className="p-5 sm:p-6">
              <h3 className="mb-4 text-base font-black text-[#DC2626]">
                2. معلومات المنتج والتخفيضات
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <DetailRow label="اسم المنتج" value={p.singleProduct.name} />
                <DetailRow label="السعر الأساسي" value={p.singleProduct.price} />
                <DetailRow
                  label="السعر بعد التخفيض"
                  value={p.singleProduct.discountPrice}
                />
                <DetailRow label="العروض والباقات" value={p.singleProduct.bundles} />
                <div className="sm:col-span-2">
                  <DetailRow label="وصف المنتج" value={p.singleProduct.description} />
                </div>
                <DetailRow label="مميزات المنتج" value={p.singleProduct.features} />
                <DetailRow label="أهم نقطة قوة" value={p.singleProduct.usp} />
              </div>

              {/* Delivery Sub-block */}
              <div className="mt-4 border-t border-emerald-100 pt-4">
                <div className="mb-3 text-sm font-extrabold text-[#064E3B]">
                  خدمة التوصيل:{' '}
                  <span className="text-[#059669]">
                    {p.hasDelivery === 'yes' ? 'نعم، متوفرة' : 'لا تتوفر خدمة التوصيل'}
                  </span>
                </div>
                {p.hasDelivery === 'yes' && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <DetailRow label="مناطق التوصيل" value={p.deliveryCities} />
                    <DetailRow label="تكلفة التوصيل" value={p.deliveryCost} />
                    <DetailRow label="مدة التوصيل" value={p.deliveryDuration} />
                    <DetailRow
                      label="طرق الدفع"
                      value={(p.paymentMethods || [])
                        .map((m) => PAYMENT_LABELS[m] || m)
                        .join('، ')}
                    />
                    <div className="sm:col-span-2">
                      <DetailRow label="ملاحظات الدفع" value={p.paymentNotes} />
                    </div>
                  </div>
                )}
              </div>
              </div>
            </div>
          )}

          {/* Services Section (Only when relevant) */}
          {includesServices && p.serviceInfo && (
            <div className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-6 shadow-sm">
              <h3 className="mb-4 text-base font-black text-[#064E3B]">
                {includesProducts ? '3. معلومات الخدمة' : '2. معلومات الخدمة'}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <DetailRow label="اسم الخدمة" value={p.serviceInfo.name} />
                <DetailRow label="السعر أو طريقة تحديده" value={p.serviceInfo.price} />
                <div className="sm:col-span-2">
                  <DetailRow label="وصف الخدمة" value={p.serviceInfo.description} />
                </div>
                <DetailRow label="مميزات الخدمة" value={p.serviceInfo.features} />
                <DetailRow label="المناطق المشمولة" value={p.serviceInfo.areas} />
                <DetailRow
                  label="طريقة تقديم الخدمة"
                  value={SERVICE_MODES[p.serviceInfo.mode] || p.serviceInfo.mode}
                />
                <DetailRow
                  label="طريقة الحجز والتواصل"
                  value={p.serviceInfo.bookingMethod}
                />
              </div>
            </div>
          )}

          {/* Colors & Preferences */}
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-6 shadow-sm">
            <h3 className="mb-4 text-base font-black text-[#064E3B]">
              الألوان والتفضيلات التصميمية
            </h3>
            <div className="space-y-3">
              {colors.presetName && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-[#F8FDFB] p-3.5">
                  <div>
                    <div className="text-[11px] font-bold text-emerald-800/70">
                      مجموعة الألوان المختارة
                    </div>
                    <div className="text-sm font-black text-[#0F172A]">
                      {colors.presetName}
                    </div>
                  </div>
                  {Array.isArray(colors.presetSwatches) &&
                    colors.presetSwatches.length > 0 && (
                      <div className="flex items-center gap-2">
                        {colors.presetSwatches.map((hex, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-bold"
                            dir="ltr"
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-slate-200"
                              style={{ backgroundColor: hex }}
                            />
                            {hex}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              )}

              {colors.customColorNames && (
                <DetailRow
                  label="أسماء الألوان المخصصة / الإضافية"
                  value={colors.customColorNames}
                />
              )}

              {Array.isArray(colors.customHexCodes) &&
                colors.customHexCodes.length > 0 && (
                  <div className="rounded-xl border border-emerald-100 bg-[#F8FDFB] p-3.5">
                    <div className="mb-2 text-[11px] font-bold text-emerald-800/70">
                      أكواد HEX المخصصة
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {colors.customHexCodes.map((code) => (
                        <span
                          key={code}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-bold"
                          dir="ltr"
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-slate-200"
                            style={{ backgroundColor: code }}
                          />
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              <DetailRow label="ملاحظات الألوان" value={colors.colorNotes} />
              <DetailRow label="هدف الصفحة الرئيسي" value={p.landingGoal} />
              <DetailRow label="آراء العملاء" value={p.testimonials} />
              <DetailRow label="الأسئلة الشائعة (FAQ)" value={p.faq} />
              <DetailRow label="بيانات SEO والتحليلات" value={p.seoAnalytics} />
              <DetailRow label="روابط الحسابات الاجتماعية" value={p.socialLinks} />
              <DetailRow label="مراجع التصميم" value={p.designReferences} />
              <DetailRow label="ملاحظات العميل الإضافية" value={p.extraNotes} />
              <DetailRow label="رابط ملفات سحابي إضافي" value={p.mediaLink} mono />
            </div>
          </div>

          {/* Attachments & Images Preview */}
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-6 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 text-base font-black text-[#064E3B]">
              <ImageIcon className="h-5 w-5 text-[#059669]" />
              <span>الصور والشعارات والمرفقات ({attachments.length})</span>
            </h3>

            {attachments.length === 0 ? (
              <p className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-6 text-center text-xs font-semibold text-slate-500">
                لا توجد مرفقات محفوظة مع هذا الطلب.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {attachments.map((att) => {
                  const viewUrl = `/api/admin/file?id=${encodeURIComponent(att.id)}`
                  const downloadUrl = `${viewUrl}&download=1`
                  return (
                    <div
                      key={att.id}
                      className="overflow-hidden rounded-2xl border border-emerald-100 bg-[#F8FDFB]"
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewImg({ ...att, viewUrl, downloadUrl })}
                        className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-100"
                      >
                        <img
                          src={viewUrl}
                          alt={att.file_name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-[#064E3B]/40 opacity-0 transition group-hover:opacity-100">
                          <Eye className="h-6 w-6 text-white" />
                        </span>
                      </button>
                      <div className="p-2.5">
                        <div className="truncate text-xs font-bold text-[#0F172A]">
                          {att.file_name}
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                          <span>
                            {att.kind === 'logo' ? 'الشعار' : 'صورة'} •{' '}
                            {formatBytes(att.size_bytes)}
                          </span>
                          <a
                            href={downloadUrl}
                            className="inline-flex items-center gap-1 font-bold text-[#059669] hover:underline"
                          >
                            <Download className="h-3 w-3" />
                            <span>تحميل</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Side Column: Status Management & Audit Log */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="h-1.5 w-full bg-gradient-to-l from-[#2563EB] via-[#DC2626] to-[#059669]" />
            <div className="p-5 sm:p-6">
            <h3 className="mb-4 text-base font-black text-[#0F172A]">
              إدارة حالة الطلب
            </h3>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  الحالة الحالية
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="brief-input font-bold"
                >
                  {Object.values(ORDER_STATUSES).map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  سبب التغيير (اختياري للسجل)
                </label>
                <input
                  type="text"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="مثال: تم تأكيد السعر مع العميل..."
                  className="brief-input"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  ملاحظات داخلية (خاصة بالإدارة فقط)
                </label>
                <textarea
                  rows={5}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="اكتب ملاحظاتك الداخلية حول هذا الطلب..."
                  className="brief-input resize-y"
                />
              </div>

              {saveMsg && (
                <div className="rounded-xl border border-[#10B981]/30 bg-[#ECFDF5] px-3 py-2 text-xs font-bold text-[#059669]">
                  {saveMsg}
                </div>
              )}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-5 py-3 text-sm font-black text-white transition hover:bg-[#2563EB] disabled:opacity-70"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span>حفظ التغييرات</span>
              </button>
            </div>
            </div>
          </div>

          {/* Audit Log */}
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-black text-[#064E3B]">
              سجل تغييرات الحالة
            </h3>
            {logs.length === 0 ? (
              <p className="text-xs text-slate-500">لا توجد تغييرات مسجلة بعد.</p>
            ) : (
              <div className="space-y-3">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={log.new_status} />
                      <span className="text-[10px] font-semibold text-slate-400">
                        {formatDateAr(log.created_at)}
                      </span>
                    </div>
                    {log.note && (
                      <p className="mt-1.5 font-medium text-slate-600">{log.note}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {previewImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewImg(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <span className="truncate text-sm font-extrabold text-[#0F172A]">
                {previewImg.file_name}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={previewImg.downloadUrl}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#059669] px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>تحميل</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewImg(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-slate-900/5 p-4">
              <img
                src={previewImg.viewUrl}
                alt={previewImg.file_name}
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function AdminDashboard({ onBackHome }) {
  const [authChecked, setAuthChecked] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)

  const [stats, setStats] = useState({
    total: 0,
    new_count: 0,
    reviewing_count: 0,
    awaiting_info_count: 0,
    in_progress_count: 0,
    completed_count: 0,
    rejected_count: 0,
  })
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [selectedOrderId, setSelectedOrderId] = useState(null)

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/me')
      const data = await res.json().catch(() => ({}))
      setAuthenticated(Boolean(data.authenticated))
    } catch {
      setAuthenticated(false)
    } finally {
      setAuthChecked(true)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const fetchOrders = useCallback(async () => {
    if (!authenticated) return
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams()
      if (search.trim()) params.set('q', search.trim())
      if (statusFilter !== 'all') params.set('status', statusFilter)
      if (fromDate) params.set('from', fromDate)
      if (toDate) params.set('to', toDate)
      const res = await fetch(`/api/admin/orders?${params.toString()}`)
      if (res.status === 401) {
        setAuthenticated(false)
        return
      }
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'تعذر جلب الطلبات.')
        return
      }
      if (data.stats) setStats(data.stats)
      setOrders(data.orders || [])
    } catch {
      setError('حدث خطأ أثناء الاتصال بالخادم.')
    } finally {
      setLoading(false)
    }
  }, [authenticated, search, statusFilter, fromDate, toDate])

  useEffect(() => {
    if (authenticated) fetchOrders()
  }, [authenticated, fetchOrders])

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    setAuthenticated(false)
    setSelectedOrderId(null)
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F2FBF7]">
        <Loader2 className="h-8 w-8 animate-spin text-[#059669]" />
      </div>
    )
  }

  if (!authenticated) {
    return (
      <LoginView
        onSuccess={() => setAuthenticated(true)}
        onBackHome={onBackHome}
      />
    )
  }

  const kpis = [
    {
      label: 'إجمالي الطلبات',
      value: stats.total,
      icon: Inbox,
      bg: 'bg-[#0F172A]',
      border: 'border-[#0F172A]',
      bar: 'bg-gradient-to-l from-[#2563EB] via-[#DC2626] to-[#10B981]',
      text: 'text-white',
      iconBg: 'bg-white/10 text-white',
      sub: 'text-slate-300',
    },
    {
      label: 'الطلبات الجديدة',
      value: stats.new_count,
      icon: Sparkles,
      bg: 'bg-white',
      border: 'border-[#059669]/20',
      bar: 'bg-[#059669]',
      text: 'text-[#059669]',
      iconBg: 'bg-[#ECFDF5] text-[#059669]',
      sub: 'text-slate-500',
    },
    {
      label: 'قيد المراجعة',
      value: stats.reviewing_count,
      icon: Clock,
      bg: 'bg-white',
      border: 'border-[#2563EB]/20',
      bar: 'bg-[#2563EB]',
      text: 'text-[#2563EB]',
      iconBg: 'bg-[#EFF6FF] text-[#2563EB]',
      sub: 'text-slate-500',
    },
    {
      label: 'قيد التنفيذ',
      value: stats.in_progress_count,
      icon: Package,
      bg: 'bg-white',
      border: 'border-[#DC2626]/20',
      bar: 'bg-[#DC2626]',
      text: 'text-[#DC2626]',
      iconBg: 'bg-[#FEF2F2] text-[#DC2626]',
      sub: 'text-slate-500',
    },
    {
      label: 'الطلبات المكتملة',
      value: stats.completed_count,
      icon: CheckCircle2,
      bg: 'bg-[#ECFDF5]',
      border: 'border-[#10B981]/30',
      bar: 'bg-[#10B981]',
      text: 'text-[#065F46]',
      iconBg: 'bg-white text-[#059669]',
      sub: 'text-emerald-800',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#0F172A]">
      {/* Tri-color Platform Admin Header (Red, Blue, Green) */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="h-[3px] w-full bg-gradient-to-l from-[#2563EB] via-[#DC2626] to-[#059669]" />
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F172A] shadow-sm">
              <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
                <rect x="4" y="5" width="9" height="5" rx="2.5" fill="#EF4444" />
                <rect x="4" y="12" width="16" height="5" rx="2.5" fill="#3B82F6" />
                <rect x="4" y="19" width="20" height="5" rx="2.5" fill="#10B981" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-black text-[#0F172A]">
                لوحة تحكم الإدارة — ECOM SPEED PRO
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                <span>إدارة طلبات صفحات الهبوط</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A] transition hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] hover:text-[#2563EB] sm:inline-flex"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>نموذج العملاء</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2 text-xs font-bold text-[#DC2626] transition hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {selectedOrderId ? (
          <OrderDetailView
            orderId={selectedOrderId}
            onBack={() => setSelectedOrderId(null)}
            onUpdated={fetchOrders}
          />
        ) : (
          <div className="space-y-6">
            {/* KPI Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {kpis.map((card) => {
                const Icon = card.icon
                return (
                  <div
                    key={card.label}
                    className={`overflow-hidden rounded-3xl border shadow-[0_12px_30px_-18px_rgba(15,23,42,0.16)] ${card.bg} ${card.border}`}
                  >
                    <div className={`h-1.5 w-full ${card.bar}`} />
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${card.sub}`}>
                          {card.label}
                        </span>
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconBg}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <div className={`mt-3 text-3xl font-black ${card.text}`}>
                        {card.value}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Search & Filters */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm">
              <div className="grid gap-3 md:grid-cols-12">
                <div className="relative md:col-span-5">
                  <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ابحث بالاسم، النشاط، رقم الطلب أو واتساب..."
                    className="brief-input pr-10"
                  />
                </div>

                <div className="relative md:col-span-3">
                  <Filter className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="brief-input pr-10 font-semibold"
                  >
                    <option value="all">جميع الحالات</option>
                    {Object.values(ORDER_STATUSES).map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative md:col-span-2">
                  <Calendar className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="brief-input pr-8 text-xs"
                    aria-label="من تاريخ"
                  />
                </div>

                <div className="flex gap-2 md:col-span-2">
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="brief-input text-xs"
                    aria-label="إلى تاريخ"
                  />
                  <button
                    type="button"
                    onClick={fetchOrders}
                    className="flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-3 text-[#2563EB] transition hover:bg-blue-100"
                    title="تحديث"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                {error}
              </div>
            )}

            {/* Orders Table */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-start text-sm">
                  <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-extrabold text-[#0F172A]">
                    <tr>
                      <th className="px-4 py-3.5 text-start">رقم الطلب</th>
                      <th className="px-4 py-3.5 text-start">اسم العميل</th>
                      <th className="px-4 py-3.5 text-start">اسم النشاط التجاري</th>
                      <th className="px-4 py-3.5 text-start">واتساب</th>
                      <th className="px-4 py-3.5 text-start">طبيعة النشاط</th>
                      <th className="px-4 py-3.5 text-start">التاريخ</th>
                      <th className="px-4 py-3.5 text-start">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading && orders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center">
                          <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#059669]" />
                        </td>
                      </tr>
                    ) : orders.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-14 text-center text-sm font-semibold text-slate-500"
                        >
                          لا توجد طلبات مطابقة حالياً.
                        </td>
                      </tr>
                    ) : (
                      orders.map((ord) => (
                        <tr
                          key={ord.id}
                          onClick={() => setSelectedOrderId(ord.id)}
                          className="cursor-pointer transition hover:bg-[#EFF6FF]/60"
                        >
                          <td className="px-4 py-3.5">
                            <span
                              className="font-mono text-xs font-black text-[#2563EB]"
                              dir="ltr"
                            >
                              {ord.order_code}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-bold text-[#0F172A]">
                            {ord.full_name}
                          </td>
                          <td className="px-4 py-3.5 font-medium text-slate-700">
                            {ord.business_name}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className="font-mono text-xs text-slate-600"
                              dir="ltr"
                            >
                              {ord.whatsapp}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs font-bold text-slate-600">
                            {ACTIVITY_TYPES[ord.activity_type]?.label ||
                              ord.activity_type}
                          </td>
                          <td className="px-4 py-3.5 text-xs text-slate-500">
                            {formatDateAr(ord.created_at)}
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={ord.status} />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
