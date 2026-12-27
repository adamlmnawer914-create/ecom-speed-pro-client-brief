import { PACKAGES_META } from '../data/translations'

export const WHATSAPP_NUMBER = '212762357491'
export const WHATSAPP_DISPLAY = '+212 762 357 491'

/**
 * Builds a clean, structured WhatsApp message for a Landing Page order.
 */
export function buildWhatsAppMessage({
  form,
  selectedPackage,
  lang,
  logoFile,
  productImages,
}) {
  const isAr = lang === 'ar'
  const line = '────────────────────'
  const pkg = PACKAGES_META[selectedPackage] || PACKAGES_META.business
  const pkgLabel = `${pkg.name} — ${pkg.price} MAD (${
    isAr ? `بدلاً من ${pkg.originalPrice} درهم` : `au lieu de ${pkg.originalPrice} DH`
  })`

  const siteLangLabels = {
    ar: isAr ? 'العربية' : 'Arabe',
    fr: isAr ? 'الفرنسية' : 'Français',
    en: isAr ? 'الإنجليزية' : 'Anglais',
    'ar-fr': isAr ? 'العربية + الفرنسية' : 'Arabe + Français',
  }

  const paymentLabels = {
    cod: isAr ? 'الدفع عند الاستلام (COD)' : 'Paiement à la livraison (COD)',
    bank: isAr ? 'تحويل بنكي' : 'Virement bancaire',
    card: isAr ? 'بطاقة بنكية / إلكترونية' : 'Carte bancaire / en ligne',
    paypal: 'PayPal',
    other: isAr ? 'أخرى' : 'Autre',
  }

  const selectedPayments = (form.paymentMethods || [])
    .map((p) => paymentLabels[p] || p)
    .join('، ')

  const header = isAr
    ? `✨ *ECOM SPEED PRO — طلب تصميم صفحة هبوط*\n${line}\n🏷 *الباقة المختارة:* ${pkgLabel}`
    : `✨ *ECOM SPEED PRO — COMMANDE LANDING PAGE*\n${line}\n🏷 *Pack choisi :* ${pkgLabel}`

  const clientBlock = isAr
    ? `\n\n👤 *1. معلومات العميل والنشاط التجاري*\n• الاسم الكامل: ${form.fullName || '-'}\n• اسم النشاط التجاري: ${form.businessName || '-'}\n• رقم واتساب العميل: ${form.whatsapp || '-'}\n• الشعار (Logo): ${
        logoFile
          ? `تم إرفاق ملف (${logoFile.name}) — سيتم إرساله مع الصور`
          : form.hasLogo === 'no'
            ? 'لا يوجد شعار حالياً (أحتاج مساعدة أو شعار بسيط)'
            : form.hasLogo === 'later'
              ? 'سأرسله لاحقاً عبر واتساب'
              : form.logoNotes || 'غير محدد'
      }`
    : `\n\n👤 *1. Informations client & marque*\n• Nom complet : ${form.fullName || '-'}\n• Nom de l'activité : ${form.businessName || '-'}\n• Numéro WhatsApp : ${form.whatsapp || '-'}\n• Logo : ${
        logoFile
          ? `Fichier prêt (${logoFile.name}) — envoyé avec les photos`
          : form.hasLogo === 'no'
            ? 'Pas encore de logo (besoin d’aide / logo simple)'
            : form.hasLogo === 'later'
              ? 'Je l’enverrai plus tard sur WhatsApp'
              : form.logoNotes || 'Non précisé'
      }`

  const extrasLines = []
  if (selectedPackage === 'business' || selectedPackage === 'pro') {
    if (form.testimonials?.trim()) {
      extrasLines.push(
        isAr
          ? `• آراء العملاء: ${form.testimonials.trim()}`
          : `• Avis clients : ${form.testimonials.trim()}`
      )
    }
    if (form.faq?.trim()) {
      extrasLines.push(
        isAr
          ? `• الأسئلة الشائعة: ${form.faq.trim()}`
          : `• FAQ : ${form.faq.trim()}`
      )
    }
  }
  if (selectedPackage === 'pro' && form.seoAnalytics?.trim()) {
    extrasLines.push(
      isAr
        ? `• SEO والتحليلات (Pixel / GA): ${form.seoAnalytics.trim()}`
        : `• SEO & Analytics (Pixel / GA) : ${form.seoAnalytics.trim()}`
    )
  }

  const productBlock = isAr
    ? `\n\n📦 *2. تفاصيل المنتج الرئيسي (صفحة هبوط)*\n• اسم المنتج: ${form.singleProduct.name || '-'}\n• السعر الأساسي: ${form.singleProduct.price || '-'}\n• السعر بعد التخفيض: ${form.singleProduct.discountPrice || 'لا يوجد'}\n• العروض والباقات: ${form.singleProduct.bundles || '-'}\n• وصف المنتج ومميزاته: ${form.singleProduct.description || '-'}\n• نقطة القوة / المشكلة التي يحلها: ${form.singleProduct.usp || '-'}\n• هدف الصفحة: ${form.landingGoal || '-'}${
        extrasLines.length ? `\n${extrasLines.join('\n')}` : ''
      }`
    : `\n\n📦 *2. Détails du produit (Landing Page)*\n• Nom du produit : ${form.singleProduct.name || '-'}\n• Prix normal : ${form.singleProduct.price || '-'}\n• Prix promotionnel : ${form.singleProduct.discountPrice || 'Aucun'}\n• Offres / packs : ${form.singleProduct.bundles || '-'}\n• Description & avantages : ${form.singleProduct.description || '-'}\n• Point fort / problème résolu : ${form.singleProduct.usp || '-'}\n• Objectif principal : ${form.landingGoal || '-'}${
        extrasLines.length ? `\n${extrasLines.join('\n')}` : ''
      }`

  const deliveryBlock = isAr
    ? `\n\n🚚 *3. التوصيل داخل المغرب والدفع*\n• المدن المتاح فيها التوصيل: ${form.deliveryCities || '-'}\n• تكلفة التوصيل: ${form.deliveryCost || '-'}\n• طرق الدفع: ${selectedPayments || '-'}${form.paymentNotes ? ` (${form.paymentNotes})` : ''}`
    : `\n\n🚚 *3. Livraison au Maroc & paiement*\n• Villes livrées : ${form.deliveryCities || '-'}\n• Frais de livraison : ${form.deliveryCost || '-'}\n• Modes de paiement : ${selectedPayments || '-'}${form.paymentNotes ? ` (${form.paymentNotes})` : ''}`

  const designBlock = isAr
    ? `\n\n🎨 *4. الهوية البصرية واللغة*\n• الألوان المفضلة: ${form.primaryColor} / ${form.secondaryColor}${form.colorNotes ? ` (${form.colorNotes})` : ''}\n• اللغة المطلوبة للصفحة: ${siteLangLabels[form.siteLanguage] || form.siteLanguage || '-'}\n• روابط الحسابات الاجتماعية: ${form.socialLinks || '-'}\n• مراجع التصميم / صفحات أعجبتني: ${form.designReferences || '-'}`
    : `\n\n🎨 *4. Identité visuelle & langue*\n• Couleurs préférées : ${form.primaryColor} / ${form.secondaryColor}${form.colorNotes ? ` (${form.colorNotes})` : ''}\n• Langue souhaitée de la page : ${siteLangLabels[form.siteLanguage] || form.siteLanguage || '-'}\n• Liens réseaux sociaux : ${form.socialLinks || '-'}\n• Références de design : ${form.designReferences || '-'}`

  const totalMedia = (logoFile ? 1 : 0) + (productImages?.length || 0)
  const mediaBlock = isAr
    ? `\n\n📸 *5. صور المنتج والشعار*\n• عدد الملفات الجاهزة للإرسال: ${totalMedia} ملف (${productImages?.length || 0} صورة منتج${logoFile ? ' + الشعار' : ''})\n• رابط الصور السحابي (إن وجد): ${form.mediaLink || 'سيتم إرسال الصور مباشرة في المحادثة'}`
    : `\n\n📸 *5. Photos produit & logo*\n• Fichiers prêts à envoyer : ${totalMedia} fichier(s) (${productImages?.length || 0} photo(s) produit${logoFile ? ' + logo' : ''})\n• Lien cloud (si disponible) : ${form.mediaLink || 'Les photos seront envoyées directement dans la conversation'}`

  const notesBlock = form.extraNotes?.trim()
    ? isAr
      ? `\n\n📝 *ملاحظات إضافية:*\n${form.extraNotes.trim()}`
      : `\n\n📝 *Notes supplémentaires :*\n${form.extraNotes.trim()}`
    : ''

  const footer = isAr
    ? `\n${line}\n✅ تم إرسال الطلب عبر *ECOM SPEED PRO — Landing Pages*`
    : `\n${line}\n✅ Envoyé via *ECOM SPEED PRO — Landing Pages*`

  return `${header}${clientBlock}${productBlock}${deliveryBlock}${designBlock}${mediaBlock}${notesBlock}${footer}`
}

export function buildMediaCaption({
  form,
  selectedPackage,
  lang,
  logoFile,
  productImages,
}) {
  const isAr = lang === 'ar'
  const pkg = PACKAGES_META[selectedPackage] || PACKAGES_META.business
  const lines = productImages.map((img, i) => `${i + 1}. ${img.file.name}`)

  if (isAr) {
    return [
      `📸 *ملفات وصور صفحة الهبوط — ${form.businessName || form.fullName || 'عميل جديد'}*`,
      `الباقة: ${pkg.name} (${pkg.price} درهم)`,
      logoFile ? `• الشعار: ${logoFile.name}` : null,
      productImages.length > 0 ? `• صور المنتج (${productImages.length}):` : null,
      ...lines,
      form.mediaLink ? `• رابط الملفات الإضافي: ${form.mediaLink}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  return [
    `📸 *Fichiers & photos Landing Page — ${form.businessName || form.fullName || 'Nouveau client'}*`,
    `Pack : ${pkg.name} (${pkg.price} DH)`,
    logoFile ? `• Logo : ${logoFile.name}` : null,
    productImages.length > 0 ? `• Photos produit (${productImages.length}) :` : null,
    ...lines,
    form.mediaLink ? `• Lien cloud complémentaire : ${form.mediaLink}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
