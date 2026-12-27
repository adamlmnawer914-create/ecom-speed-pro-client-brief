import { ensureSchema, generateId, generateOrderCode } from './_lib/db.js'

const PACKAGE_PRICES = {
  basic: 489,
  business: 949,
  pro: 1499,
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const {
      selectedPackage = 'business',
      activityType = 'products',
      form = {},
      attachments = [],
    } = body

    const pkgId = ['basic', 'business', 'pro'].includes(selectedPackage)
      ? selectedPackage
      : 'business'
    const pkgPrice = PACKAGE_PRICES[pkgId]
    const actType = ['products', 'services', 'both'].includes(activityType)
      ? activityType
      : 'products'

    const fullName = String(form.fullName || '').trim()
    const businessName = String(form.businessName || '').trim()
    const whatsapp = String(form.whatsapp || '').trim()

    if (!fullName || !businessName || whatsapp.replace(/\D/g, '').length < 7) {
      return res.status(400).json({
        error: 'يرجى إكمال المعلومات الشخصية والتجارية ورقم واتساب بشكل صحيح.',
      })
    }

    const includesProducts = actType === 'products' || actType === 'both'
    const includesServices = actType === 'services' || actType === 'both'

    if (includesProducts) {
      const pName = String(form.singleProduct?.name || '').trim()
      const pPrice = String(form.singleProduct?.price || '').trim()
      const pDesc = String(form.singleProduct?.description || '').trim()
      if (!pName || !pPrice || !pDesc) {
        return res.status(400).json({
          error: 'يرجى إدخال اسم المنتج وسعره ووصفه.',
        })
      }
      if (form.hasDelivery === 'yes') {
        if (
          !String(form.deliveryCities || '').trim() ||
          !String(form.deliveryCost || '').trim() ||
          !String(form.deliveryDuration || '').trim() ||
          !Array.isArray(form.paymentMethods) ||
          form.paymentMethods.length === 0
        ) {
          return res.status(400).json({
            error: 'يرجى إكمال بيانات التوصيل (المناطق، التكلفة، المدة) وطرق الدفع.',
          })
        }
      }
    }

    if (includesServices) {
      const sName = String(form.serviceInfo?.name || '').trim()
      const sDesc = String(form.serviceInfo?.description || '').trim()
      if (!sName || !sDesc) {
        return res.status(400).json({
          error: 'يرجى إدخال اسم الخدمة ووصفها.',
        })
      }
    }

    const sql = await ensureSchema()
    const orderId = generateId('ord')
    let orderCode = generateOrderCode()

    // Retry code collision safely once
    const existing = await sql`
      SELECT id FROM brief_orders WHERE order_code = ${orderCode} LIMIT 1
    `
    if (existing.length > 0) {
      orderCode = generateOrderCode()
    }

    // Store clean structured payload relevant to the order
    const payload = {
      landingPageLanguage: 'اللهجة المغربية (Moroccan Darija)',
      hasLogo: form.hasLogo || 'later',
      logoNotes: String(form.logoNotes || '').trim(),
      singleProduct: includesProducts ? form.singleProduct || {} : null,
      hasDelivery: includesProducts ? form.hasDelivery || 'no' : null,
      deliveryCities:
        includesProducts && form.hasDelivery === 'yes'
          ? String(form.deliveryCities || '').trim()
          : '',
      deliveryCost:
        includesProducts && form.hasDelivery === 'yes'
          ? String(form.deliveryCost || '').trim()
          : '',
      deliveryDuration:
        includesProducts && form.hasDelivery === 'yes'
          ? String(form.deliveryDuration || '').trim()
          : '',
      paymentMethods:
        includesProducts && form.hasDelivery === 'yes'
          ? Array.isArray(form.paymentMethods)
            ? form.paymentMethods
            : []
          : [],
      paymentNotes:
        includesProducts && form.hasDelivery === 'yes'
          ? String(form.paymentNotes || '').trim()
          : '',
      serviceInfo: includesServices ? form.serviceInfo || {} : null,
      landingGoal: String(form.landingGoal || '').trim(),
      testimonials: String(form.testimonials || '').trim(),
      faq: String(form.faq || '').trim(),
      seoAnalytics: String(form.seoAnalytics || '').trim(),
      colors: {
        presetId: form.selectedColorPreset || '',
        presetName: form.selectedColorPresetName || '',
        presetSwatches: Array.isArray(form.selectedColorPresetSwatches)
          ? form.selectedColorPresetSwatches
          : [],
        useCustomColors: Boolean(form.useCustomColors),
        customColorNames: String(form.customColorNames || '').trim(),
        customHexCodes: Array.isArray(form.customHexCodes)
          ? form.customHexCodes.filter(Boolean)
          : [],
        colorNotes: String(form.colorNotes || '').trim(),
      },
      socialLinks: String(form.socialLinks || '').trim(),
      designReferences: String(form.designReferences || '').trim(),
      mediaLink: String(form.mediaLink || '').trim(),
      extraNotes: String(form.extraNotes || '').trim(),
    }

    const inserted = await sql`
      INSERT INTO brief_orders (
        id, order_code, package_id, package_price, activity_type,
        full_name, business_name, whatsapp, status, payload_json
      ) VALUES (
        ${orderId}, ${orderCode}, ${pkgId}, ${pkgPrice}, ${actType},
        ${fullName}, ${businessName}, ${whatsapp}, 'new', ${JSON.stringify(payload)}::jsonb
      )
      RETURNING id, order_code, status, created_at
    `

    // Link uploaded attachments
    if (Array.isArray(attachments) && attachments.length > 0) {
      for (const att of attachments.slice(0, 30)) {
        if (!att?.pathname || !att?.url) continue
        const attId = generateId('att')
        await sql`
          INSERT INTO brief_attachments (
            id, order_id, kind, file_name, content_type, size_bytes, blob_pathname, blob_url
          ) VALUES (
            ${attId},
            ${orderId},
            ${['logo', 'product', 'service', 'other'].includes(att.kind) ? att.kind : 'product'},
            ${String(att.fileName || 'image').slice(0, 140)},
            ${String(att.contentType || 'image/jpeg').slice(0, 80)},
            ${Number(att.sizeBytes) || 0},
            ${String(att.pathname)},
            ${String(att.url)}
          )
        `
      }
    }

    // Write initial status audit log
    await sql`
      INSERT INTO brief_status_logs (id, order_id, old_status, new_status, note)
      VALUES (${generateId('log')}, ${orderId}, NULL, 'new', 'تم استلام الطلب من نموذج العميل')
    `

    return res.status(201).json({
      ok: true,
      orderId: inserted[0].id,
      orderCode: inserted[0].order_code,
      status: inserted[0].status,
      createdAt: inserted[0].created_at,
    })
  } catch (err) {
    console.error('Create order error:', err)
    return res.status(500).json({
      error: 'حدث خطأ أثناء حفظ الطلب في قاعدة البيانات. يرجى المحاولة مرة أخرى.',
    })
  }
}
