import { useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServiceSelector from './components/ServiceSelector'
import BriefForm from './components/BriefForm'
import ReviewModal from './components/ReviewModal'
import Footer from './components/Footer'
import AdminDashboard from './components/AdminDashboard'
import { translations } from './data/translations'
import { buildWhatsAppMessage, getWhatsAppUrl } from './utils/whatsapp'

const STORAGE_KEY = 'ecom-speed-pro-landing-pages-v3'

const createInitialForm = () => ({
  fullName: '',
  businessName: '',
  whatsapp: '',
  hasLogo: 'have',
  logoNotes: '',
  singleProduct: {
    name: '',
    price: '',
    discountPrice: '',
    bundles: '',
    description: '',
    features: '',
    usp: '',
  },
  hasDelivery: 'yes',
  deliveryCities: '',
  deliveryCost: '',
  deliveryDuration: '',
  paymentMethods: ['cod'],
  paymentNotes: '',
  serviceInfo: {
    name: '',
    description: '',
    features: '',
    price: '',
    areas: '',
    mode: 'online',
    bookingMethod: '',
  },
  landingGoal: '',
  testimonials: '',
  faq: '',
  seoAnalytics: '',
  selectedColorPreset: 'mint-white',
  selectedColorPresetName: 'الأخضر النعناعي والأبيض',
  selectedColorPresetSwatches: ['#10B981', '#FFFFFF'],
  useCustomColors: false,
  customColorNames: '',
  customHexCodes: [],
  colorNotes: '',
  socialLinks: '',
  designReferences: '',
  mediaLink: '',
  extraNotes: '',
})

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('تعذر قراءة الملف'))
    reader.readAsDataURL(file)
  })
}

async function uploadSingleFile(file, kind) {
  const base64 = await fileToBase64(file)
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || 'image/png',
      kind,
      base64,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `تعذر رفع الملف: ${file.name}`)
  }
  return data
}

export default function App() {
  const [route, setRoute] = useState(() =>
    window.location.pathname.startsWith('/admin') ? 'admin' : 'home'
  )

  const [selectedPackage, setSelectedPackage] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return ['basic', 'business', 'pro'].includes(saved.selectedPackage)
        ? saved.selectedPackage
        : 'business'
    } catch {
      return 'business'
    }
  })

  const [activityType, setActivityType] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return ['products', 'services', 'both'].includes(saved.activityType)
        ? saved.activityType
        : 'products'
    } catch {
      return 'products'
    }
  })

  const [form, setForm] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      if (saved.form) {
        const init = createInitialForm()
        return {
          ...init,
          ...saved.form,
          singleProduct: {
            ...init.singleProduct,
            ...(saved.form.singleProduct || {}),
          },
          serviceInfo: {
            ...init.serviceInfo,
            ...(saved.form.serviceInfo || {}),
          },
        }
      }
    } catch {
      // ignore invalid storage
    }
    return createInitialForm()
  })

  const [logoFile, setLogoFile] = useState(null)
  const [productImages, setProductImages] = useState([])
  const [errors, setErrors] = useState({})
  const [hasValidationAlert, setHasValidationAlert] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadStatusText, setUploadStatusText] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [savedOrderCode, setSavedOrderCode] = useState('')

  const t = translations.ar

  // Keep Arabic RTL permanently across client brief & admin dashboard
  useEffect(() => {
    document.documentElement.lang = 'ar'
    document.documentElement.dir = 'rtl'
  }, [])

  // Handle browser back/forward for /admin
  useEffect(() => {
    const onPop = () => {
      setRoute(window.location.pathname.startsWith('/admin') ? 'admin' : 'home')
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (nextRoute) => {
    const path = nextRoute === 'admin' ? '/admin' : '/'
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setRoute(nextRoute)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Autosave draft text fields locally
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ selectedPackage, activityType, form })
      )
    } catch {
      // ignore quota errors
    }
  }, [selectedPackage, activityType, form])

  const progress = useMemo(() => {
    const includesProducts = activityType === 'products' || activityType === 'both'
    const includesServices = activityType === 'services' || activityType === 'both'
    const checks = [
      form.fullName.trim().length > 1,
      form.businessName.trim().length > 1,
      form.whatsapp.replace(/\D/g, '').length >= 7,
      Boolean(form.selectedColorPreset) ||
        Boolean(form.customColorNames.trim()) ||
        form.customHexCodes.length > 0,
      productImages.length > 0 || form.mediaLink.trim().length > 5 || !!logoFile,
    ]
    if (includesProducts) {
      checks.push(
        form.singleProduct.name.trim().length > 1,
        form.singleProduct.price.trim().length > 0,
        form.singleProduct.description.trim().length > 3
      )
      if (form.hasDelivery === 'yes') {
        checks.push(
          form.deliveryCities.trim().length > 1,
          form.deliveryCost.trim().length > 0,
          form.deliveryDuration.trim().length > 0,
          form.paymentMethods.length > 0
        )
      }
    }
    if (includesServices) {
      checks.push(
        form.serviceInfo.name.trim().length > 1,
        form.serviceInfo.description.trim().length > 3
      )
    }
    const done = checks.filter(Boolean).length
    return Math.round((done / checks.length) * 100)
  }, [form, activityType, productImages.length, logoFile])

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
    setHasValidationAlert(false)
    setSubmitError('')
  }

  const setSingleProductField = (key, value) => {
    setForm((prev) => ({
      ...prev,
      singleProduct: { ...prev.singleProduct, [key]: value },
    }))
    const errMap = {
      name: 'singleProductName',
      price: 'singleProductPrice',
      description: 'singleProductDesc',
    }
    if (errMap[key] && errors[errMap[key]]) {
      setErrors((prev) => ({ ...prev, [errMap[key]]: undefined }))
    }
    setHasValidationAlert(false)
    setSubmitError('')
  }

  const setServiceInfoField = (key, value) => {
    setForm((prev) => ({
      ...prev,
      serviceInfo: { ...prev.serviceInfo, [key]: value },
    }))
    const errMap = {
      name: 'serviceName',
      description: 'serviceDesc',
    }
    if (errMap[key] && errors[errMap[key]]) {
      setErrors((prev) => ({ ...prev, [errMap[key]]: undefined }))
    }
    setHasValidationAlert(false)
    setSubmitError('')
  }

  const togglePayment = (key) => {
    setForm((prev) => {
      const exists = prev.paymentMethods.includes(key)
      return {
        ...prev,
        paymentMethods: exists
          ? prev.paymentMethods.filter((m) => m !== key)
          : [...prev.paymentMethods, key],
      }
    })
    if (errors.paymentMethods) {
      setErrors((prev) => ({ ...prev, paymentMethods: undefined }))
    }
    setHasValidationAlert(false)
  }

  const validate = () => {
    const next = {}
    const includesProducts = activityType === 'products' || activityType === 'both'
    const includesServices = activityType === 'services' || activityType === 'both'

    if (!form.fullName.trim()) next.fullName = t.errors.fullName
    if (!form.businessName.trim()) next.businessName = t.errors.businessName
    if (form.whatsapp.replace(/\D/g, '').length < 7) next.whatsapp = t.errors.whatsapp

    if (includesProducts) {
      if (!form.singleProduct.name.trim()) {
        next.singleProductName = t.errors.singleProductName
      }
      if (!form.singleProduct.price.trim()) {
        next.singleProductPrice = t.errors.singleProductPrice
      }
      if (!form.singleProduct.description.trim()) {
        next.singleProductDesc = t.errors.singleProductDesc
      }
      if (form.hasDelivery === 'yes') {
        if (!form.deliveryCities.trim()) next.deliveryCities = t.errors.deliveryCities
        if (!form.deliveryCost.trim()) next.deliveryCost = t.errors.deliveryCost
        if (!form.deliveryDuration.trim()) next.deliveryDuration = t.errors.deliveryDuration
        if (!form.paymentMethods.length) next.paymentMethods = t.errors.paymentMethods
      }
    }

    if (includesServices) {
      if (!form.serviceInfo.name.trim()) next.serviceName = t.errors.serviceName
      if (!form.serviceInfo.description.trim()) next.serviceDesc = t.errors.serviceDesc
    }

    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setHasValidationAlert(true)
      setSubmitError('')
      const firstKey = Object.keys(nextErrors)[0]
      const targetEl = document.getElementById(`field-${firstKey}`)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
        targetEl.focus?.()
      }
      return
    }

    setErrors({})
    setHasValidationAlert(false)
    setSubmitError('')
    setIsSubmitting(true)

    try {
      const uploadedAttachments = []
      const totalFiles = (logoFile ? 1 : 0) + productImages.length
      let doneFiles = 0

      if (logoFile) {
        setUploadStatusText(`جاري رفع الشعار (${doneFiles + 1}/${totalFiles})...`)
        const att = await uploadSingleFile(logoFile, 'logo')
        uploadedAttachments.push(att)
        doneFiles += 1
      }

      for (const img of productImages) {
        setUploadStatusText(`جاري رفع الصور (${doneFiles + 1}/${totalFiles})...`)
        const kind = activityType === 'services' ? 'service' : 'product'
        const att = await uploadSingleFile(img.file, kind)
        uploadedAttachments.push(att)
        doneFiles += 1
      }

      setUploadStatusText('جاري حفظ الطلب في قاعدة البيانات...')
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selectedPackage,
          activityType,
          form,
          attachments: uploadedAttachments,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'تعذر حفظ الطلب في قاعدة البيانات.')
      }

      const code = data.orderCode || ''
      setSavedOrderCode(code)
      setUploadStatusText('')

      // Build structured message with reference code & open WhatsApp
      const waMsg = buildWhatsAppMessage({
        form,
        selectedPackage,
        activityType,
        orderCode: code,
        logoFile,
        productImages,
      })

      setModalOpen(true)
      try {
        window.open(getWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer')
      } catch {
        // user can click the button in the modal if popup blocked
      }
    } catch (err) {
      setSubmitError(err?.message || 'حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مجدداً.')
      setUploadStatusText('')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    if (!window.confirm(t.resetConfirm)) return
    setForm(createInitialForm())
    setLogoFile(null)
    productImages.forEach((img) => {
      if (img.preview) URL.revokeObjectURL(img.preview)
    })
    setProductImages([])
    setErrors({})
    setHasValidationAlert(false)
    setSubmitError('')
    setSavedOrderCode('')
    localStorage.removeItem(STORAGE_KEY)
  }

  const formattedMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        form,
        selectedPackage,
        activityType,
        orderCode: savedOrderCode,
        logoFile,
        productImages,
      }),
    [form, selectedPackage, activityType, savedOrderCode, logoFile, productImages]
  )

  if (route === 'admin') {
    return (
      <MotionConfig reducedMotion="user">
        <AdminDashboard onBackHome={() => navigate('home')} />
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6FBF9] text-[#0F172A]">
        <Navbar
          t={t}
          progress={progress}
          onGoAdmin={() => navigate('admin')}
        />

        <main>
          <HeroSection t={t} />

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ServiceSelector
              selectedPackage={selectedPackage}
              setSelectedPackage={(next) => {
                setSelectedPackage(next)
                setErrors({})
                setHasValidationAlert(false)
              }}
              t={t}
            />
          </div>

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <BriefForm
              t={t}
              selectedPackage={selectedPackage}
              activityType={activityType}
              setActivityType={(next) => {
                setActivityType(next)
                setErrors({})
                setHasValidationAlert(false)
              }}
              form={form}
              setField={setField}
              setSingleProductField={setSingleProductField}
              setServiceInfoField={setServiceInfoField}
              togglePayment={togglePayment}
              logoFile={logoFile}
              setLogoFile={setLogoFile}
              productImages={productImages}
              setProductImages={setProductImages}
              errors={errors}
              hasValidationAlert={hasValidationAlert}
              submitError={submitError}
              isSubmitting={isSubmitting}
              uploadStatusText={uploadStatusText}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>
        </main>

        <Footer t={t} />

        <ReviewModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          message={formattedMessage}
          orderCode={savedOrderCode}
          t={t}
        />
      </div>
    </MotionConfig>
  )
}
