import { PACKAGES_META } from '../data/translations'
import { ACTIVITY_TYPES, PAYMENT_LABELS, SERVICE_MODES } from '../data/constants'

export const WHATSAPP_NUMBER = '212762357491'
export const WHATSAPP_DISPLAY = '+212 762 357 491'

/**
 * Builds a clean, structured Arabic WhatsApp message for a saved Landing Page order.
 */
export function buildWhatsAppMessage({
  form,
  selectedPackage,
  activityType,
  orderCode,
  logoFile,
  productImages,
}) {
  const line = '────────────────────'
  const pkg = PACKAGES_META[selectedPackage] || PACKAGES_META.business
  const activityLabel = ACTIVITY_TYPES[activityType]?.label || activityType
  const includesProducts = activityType === 'products' || activityType === 'both'
  const includesServices = activityType === 'services' || activityType === 'both'

  const header = [
    `✨ *ECOM SPEED PRO — طلب تصميم صفحة هبوط*`,
    line,
    orderCode ? `🔢 *رقم الطلب المرجعي:* ${orderCode}` : null,
    `🏷 *الباقة المختارة:* ${pkg.name} — ${pkg.price} درهم (بدلاً من ${pkg.originalPrice} درهم)`,
    `📌 *طبيعة النشاط:* ${activityLabel}`,
    `🗣️ *لغة صفحة الهبوط:* اللهجة المغربية`,
  ]
    .filter(Boolean)
    .join('\n')

  const clientBlock = [
    ``,
    `👤 *1. معلومات العميل والنشاط التجاري*`,
    `• الاسم الكامل: ${form.fullName || '-'}`,
    `• اسم النشاط التجاري: ${form.businessName || '-'}`,
    `• رقم واتساب: ${form.whatsapp || '-'}`,
    `• الشعار: ${
      logoFile
        ? `تم رفعه وحفظه (${logoFile.name})`
        : form.hasLogo === 'no'
          ? 'لا يوجد شعار حالياً'
          : 'سيتم إرساله لاحقاً'
    }`,
  ].join('\n')

  const blocks = [header, clientBlock]

  if (includesProducts) {
    const p = form.singleProduct || {}
    const productLines = [
      ``,
      `📦 *2. تفاصيل المنتج والأسعار*`,
      `• اسم المنتج: ${p.name || '-'}`,
      `• السعر الأساسي: ${p.price || '-'}`,
      p.discountPrice ? `• السعر بعد التخفيض: ${p.discountPrice}` : null,
      p.bundles ? `• العروض والباقات: ${p.bundles}` : null,
      `• الوصف: ${p.description || '-'}`,
      p.features ? `• المميزات: ${p.features}` : null,
      p.usp ? `• نقطة القوة: ${p.usp}` : null,
      `• هل يتوفر توصيل؟ ${form.hasDelivery === 'yes' ? 'نعم' : 'لا'}`,
    ].filter(Boolean)

    if (form.hasDelivery === 'yes') {
      const payText = (form.paymentMethods || [])
        .map((m) => PAYMENT_LABELS[m] || m)
        .join('، ')
      productLines.push(
        `• مناطق التوصيل: ${form.deliveryCities || '-'}`,
        `• تكلفة التوصيل: ${form.deliveryCost || '-'}`,
        `• مدة التوصيل: ${form.deliveryDuration || '-'}`,
        `• طرق الدفع: ${payText || '-'}${form.paymentNotes ? ` (${form.paymentNotes})` : ''}`
      )
    }
    blocks.push(productLines.join('\n'))
  }

  if (includesServices) {
    const s = form.serviceInfo || {}
    const serviceLines = [
      ``,
      `🛠️ *${includesProducts ? '3' : '2'}. تفاصيل الخدمة*`,
      `• اسم الخدمة: ${s.name || '-'}`,
      `• وصف الخدمة: ${s.description || '-'}`,
      s.features ? `• مميزات الخدمة: ${s.features}` : null,
      s.price ? `• السعر أو طريقة تحديده: ${s.price}` : null,
      s.areas ? `• المناطق المشمولة: ${s.areas}` : null,
      `• طريقة التقديم: ${SERVICE_MODES[s.mode] || s.mode || '-'}`,
      s.bookingMethod ? `• طريقة الحجز والتواصل: ${s.bookingMethod}` : null,
    ].filter(Boolean)
    blocks.push(serviceLines.join('\n'))
  }

  const colorParts = []
  if (form.selectedColorPresetName) {
    colorParts.push(`المجموعة المختارة: ${form.selectedColorPresetName}`)
  }
  if (form.customColorNames?.trim()) {
    colorParts.push(`ألوان إضافية: ${form.customColorNames.trim()}`)
  }
  if (Array.isArray(form.customHexCodes) && form.customHexCodes.length > 0) {
    colorParts.push(`أكواد HEX: ${form.customHexCodes.join('، ')}`)
  }

  const designBlock = [
    ``,
    `🎨 *الهوية البصرية والتفضيلات*`,
    colorParts.length ? `• ${colorParts.join('\n• ')}` : '• الألوان: حسب اختيار المصمم',
    form.colorNotes ? `• ملاحظات الألوان: ${form.colorNotes}` : null,
    form.landingGoal ? `• هدف الصفحة: ${form.landingGoal}` : null,
    form.socialLinks ? `• الحسابات الاجتماعية: ${form.socialLinks}` : null,
    form.designReferences ? `• مراجع التصميم: ${form.designReferences}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  blocks.push(designBlock)

  const mediaCount = (logoFile ? 1 : 0) + (productImages?.length || 0)
  blocks.push(
    [
      ``,
      `📸 *الصور والمرفقات*`,
      `• عدد الملفات المحفوظة في النظام: ${mediaCount} ملف`,
      form.mediaLink ? `• رابط إضافي: ${form.mediaLink}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  )

  if (form.extraNotes?.trim()) {
    blocks.push(`\n📝 *ملاحظات إضافية:*\n${form.extraNotes.trim()}`)
  }

  blocks.push(`\n${line}\n✅ تم حفظ الطلب في قاعدة البيانات عبر *ECOM SPEED PRO*`)

  return blocks.join('\n')
}

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
