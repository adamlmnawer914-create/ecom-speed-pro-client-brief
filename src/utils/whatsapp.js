export const WHATSAPP_NUMBER = '212762357491'
export const WHATSAPP_DISPLAY = '+212 762 357 491'

/**
 * Builds a clean, structured WhatsApp message containing all brief fields.
 */
export function buildWhatsAppMessage({
  form,
  service,
  lang,
  logoFile,
  productImages,
}) {
  const isAr = lang === 'ar'
  const line = '────────────────────'

  const serviceLabel =
    service === 'landing'
      ? isAr
        ? 'تصميم صفحة هبوط (Landing Page)'
        : 'Page de destination (Landing Page)'
      : isAr
        ? 'تصميم متجر إلكتروني (E-commerce Store)'
        : 'Boutique en ligne (E-commerce Store)'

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
    ? `✨ *ECOM SPEED PRO — طلب مشروع جديد*\n${line}\n🛠 *الخدمة المطلوبة:* ${serviceLabel}`
    : `✨ *ECOM SPEED PRO — NOUVEAU BRIEF CLIENT*\n${line}\n🛠 *Service choisi :* ${serviceLabel}`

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

  let productsBlock = ''
  if (service === 'landing') {
    productsBlock = isAr
      ? `\n\n📦 *2. تفاصيل المنتج الرئيسي (صفحة هبوط)*\n• اسم المنتج: ${form.singleProduct.name || '-'}\n• السعر الأساسي: ${form.singleProduct.price || '-'}\n• السعر بعد التخفيض: ${form.singleProduct.discountPrice || 'لا يوجد'}\n• العروض والباقات: ${form.singleProduct.bundles || '-'}\n• وصف المنتج ومميزاته: ${form.singleProduct.description || '-'}\n• نقطة القوة / المشكلة التي يحلها: ${form.singleProduct.usp || '-'}\n• هدف الصفحة: ${form.landingGoal || '-'}`
      : `\n\n📦 *2. Détails du produit (Landing Page)*\n• Nom du produit : ${form.singleProduct.name || '-'}\n• Prix normal : ${form.singleProduct.price || '-'}\n• Prix promotionnel : ${form.singleProduct.discountPrice || 'Aucun'}\n• Offres / packs : ${form.singleProduct.bundles || '-'}\n• Description & avantages : ${form.singleProduct.description || '-'}\n• Point fort / problème résolu : ${form.singleProduct.usp || '-'}\n• Objectif principal : ${form.landingGoal || '-'}`
  } else {
    const list = (form.products || [])
      .filter((p) => p.name || p.price || p.description)
      .map((p, idx) => {
        if (isAr) {
          return `  ${idx + 1}) *${p.name || 'منتج بدون اسم'}*${p.category ? ` (${p.category})` : ''}\n     السعر: ${p.price || '-'}${p.discountPrice ? ` | التخفيض: ${p.discountPrice}` : ''}${p.variants ? `\n     المقاسات/الألوان: ${p.variants}` : ''}${p.description ? `\n     الوصف: ${p.description}` : ''}`
        }
        return `  ${idx + 1}) *${p.name || 'Produit sans nom'}*${p.category ? ` (${p.category})` : ''}\n     Prix : ${p.price || '-'}${p.discountPrice ? ` | Promo : ${p.discountPrice}` : ''}${p.variants ? `\n     Variantes : ${p.variants}` : ''}${p.description ? `\n     Description : ${p.description}` : ''}`
      })
      .join('\n\n')

    productsBlock = isAr
      ? `\n\n🛍 *2. تفاصيل المتجر والمنتجات*\n• عدد التصنيفات التقريبي: ${form.storeCategories || '-'}\n• الأقسام المطلوبة بالمتجر: ${form.storeSections || '-'}\n• المنتجات (${(form.products || []).length}):\n${list || '-'}`
      : `\n\n🛍 *2. Détails de la boutique & produits*\n• Catégories estimées : ${form.storeCategories || '-'}\n• Sections souhaitées : ${form.storeSections || '-'}\n• Produits (${(form.products || []).length}) :\n${list || '-'}`
  }

  const deliveryBlock = isAr
    ? `\n\n🚚 *3. التوصيل والدفع*\n• المدن المتاح فيها التوصيل: ${form.deliveryCities || '-'}\n• تكلفة التوصيل: ${form.deliveryCost || '-'}\n• طرق الدفع: ${selectedPayments || '-'}${form.paymentNotes ? ` (${form.paymentNotes})` : ''}`
    : `\n\n🚚 *3. Livraison & paiement*\n• Villes livrées : ${form.deliveryCities || '-'}\n• Frais de livraison : ${form.deliveryCost || '-'}\n• Modes de paiement : ${selectedPayments || '-'}${form.paymentNotes ? ` (${form.paymentNotes})` : ''}`

  const designBlock = isAr
    ? `\n\n🎨 *4. الهوية البصرية واللغة*\n• الألوان المفضلة: ${form.primaryColor} / ${form.secondaryColor}${form.colorNotes ? ` (${form.colorNotes})` : ''}\n• اللغة المطلوبة للموقع: ${siteLangLabels[form.siteLanguage] || form.siteLanguage || '-'}\n• روابط المواقع والحسابات الاجتماعية: ${form.socialLinks || '-'}\n• مراجع التصميم / مواقع أعجبتني: ${form.designReferences || '-'}`
    : `\n\n🎨 *4. Identité visuelle & langue*\n• Couleurs préférées : ${form.primaryColor} / ${form.secondaryColor}${form.colorNotes ? ` (${form.colorNotes})` : ''}\n• Langue souhaitée du site : ${siteLangLabels[form.siteLanguage] || form.siteLanguage || '-'}\n• Liens site & réseaux sociaux : ${form.socialLinks || '-'}\n• Références de design : ${form.designReferences || '-'}`

  const totalMedia = (logoFile ? 1 : 0) + (productImages?.length || 0)
  const mediaBlock = isAr
    ? `\n\n📸 *5. صور المنتجات والشعار*\n• عدد الملفات الجاهزة للإرسال: ${totalMedia} ملف (${productImages?.length || 0} صورة منتج${logoFile ? ' + الشعار' : ''})\n• رابط الصور السحابي (إن وجد): ${form.mediaLink || 'سيتم إرسال الصور مباشرة في المحادثة'}`
    : `\n\n📸 *5. Photos produits & logo*\n• Fichiers prêts à envoyer : ${totalMedia} fichier(s) (${productImages?.length || 0} photo(s) produit${logoFile ? ' + logo' : ''})\n• Lien cloud (si disponible) : ${form.mediaLink || 'Les photos seront envoyées directement dans la conversation'}`

  const notesBlock = form.extraNotes?.trim()
    ? isAr
      ? `\n\n📝 *ملاحظات إضافية:*\n${form.extraNotes.trim()}`
      : `\n\n📝 *Notes supplémentaires :*\n${form.extraNotes.trim()}`
    : ''

  const footer = isAr
    ? `\n${line}\n✅ تم إرسال الطلب عبر *ECOM SPEED PRO CLIENT BRIEF*`
    : `\n${line}\n✅ Envoyé via *ECOM SPEED PRO CLIENT BRIEF*`

  return `${header}${clientBlock}${productsBlock}${deliveryBlock}${designBlock}${mediaBlock}${notesBlock}${footer}`
}

export function buildMediaCaption({ form, service, lang, logoFile, productImages }) {
  const isAr = lang === 'ar'
  const lines = productImages.map((img, i) => {
    const tag = img.productTag ? ` [${img.productTag}]` : ''
    return `${i + 1}. ${img.file.name}${tag}`
  })

  if (isAr) {
    return [
      `📸 *ملفات وصور المشروع — ${form.businessName || form.fullName || 'عميل جديد'}*`,
      `الخدمة: ${service === 'landing' ? 'صفحة هبوط' : 'متجر إلكتروني'}`,
      logoFile ? `• الشعار: ${logoFile.name}` : null,
      productImages.length > 0 ? `• صور المنتجات (${productImages.length}):` : null,
      ...lines,
      form.mediaLink ? `• رابط الملفات الإضافي: ${form.mediaLink}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  return [
    `📸 *Fichiers & photos du projet — ${form.businessName || form.fullName || 'Nouveau client'}*`,
    `Service : ${service === 'landing' ? 'Landing Page' : 'Boutique E-commerce'}`,
    logoFile ? `• Logo : ${logoFile.name}` : null,
    productImages.length > 0 ? `• Photos produits (${productImages.length}) :` : null,
    ...lines,
    form.mediaLink ? `• Lien cloud complémentaire : ${form.mediaLink}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
