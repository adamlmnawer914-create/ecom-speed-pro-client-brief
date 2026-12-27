import { useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServiceSelector from './components/ServiceSelector'
import BriefForm from './components/BriefForm'
import ReviewModal from './components/ReviewModal'
import Footer from './components/Footer'
import { translations } from './data/translations'
import { buildWhatsAppMessage } from './utils/whatsapp'

const STORAGE_KEY = 'ecom-speed-pro-landing-pages-v2'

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
    usp: '',
  },
  landingGoal: '',
  testimonials: '',
  faq: '',
  seoAnalytics: '',
  deliveryCities: '',
  deliveryCost: '',
  paymentMethods: ['cod'],
  paymentNotes: '',
  primaryColor: '#2563EB',
  secondaryColor: '#059669',
  colorNotes: '',
  siteLanguage: 'ar',
  socialLinks: '',
  designReferences: '',
  mediaLink: '',
  extraNotes: '',
})

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return saved.lang === 'fr' ? 'fr' : 'ar'
    } catch {
      return 'ar'
    }
  })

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

  const [form, setForm] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      if (saved.form) {
        return {
          ...createInitialForm(),
          ...saved.form,
          singleProduct: {
            ...createInitialForm().singleProduct,
            ...(saved.form.singleProduct || {}),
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
  const [modalOpen, setModalOpen] = useState(false)
  const savedTime = true

  const t = translations[lang]

  // Apply RTL/LTR and lang on document root
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [lang, t.dir])

  // Autosave draft text fields to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang, selectedPackage, form })
      )
    } catch {
      // ignore quota errors
    }
  }, [lang, selectedPackage, form])

  // Calculate live completion percentage
  const progress = useMemo(() => {
    const checks = [
      form.fullName.trim().length > 1,
      form.businessName.trim().length > 1,
      form.whatsapp.trim().length >= 6,
      form.singleProduct.name.trim().length > 1,
      form.singleProduct.price.trim().length > 0,
      form.singleProduct.description.trim().length > 3,
      form.deliveryCities.trim().length > 1,
      form.deliveryCost.trim().length > 0,
      form.paymentMethods.length > 0,
      form.socialLinks.trim().length > 2 || form.designReferences.trim().length > 2,
      productImages.length > 0 || form.mediaLink.trim().length > 5 || !!logoFile,
    ]
    const done = checks.filter(Boolean).length
    return Math.round((done / checks.length) * 100)
  }, [form, productImages.length, logoFile])

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
    setHasValidationAlert(false)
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
    if (!form.fullName.trim()) next.fullName = t.errors.fullName
    if (!form.businessName.trim()) next.businessName = t.errors.businessName
    if (form.whatsapp.replace(/\D/g, '').length < 7) next.whatsapp = t.errors.whatsapp
    if (!form.singleProduct.name.trim()) {
      next.singleProductName = t.errors.singleProductName
    }
    if (!form.singleProduct.price.trim()) {
      next.singleProductPrice = t.errors.singleProductPrice
    }
    if (!form.singleProduct.description.trim()) {
      next.singleProductDesc = t.errors.singleProductDesc
    }
    if (!form.deliveryCities.trim()) next.deliveryCities = t.errors.deliveryCities
    if (!form.deliveryCost.trim()) next.deliveryCost = t.errors.deliveryCost
    if (!form.paymentMethods.length) next.paymentMethods = t.errors.paymentMethods
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setHasValidationAlert(true)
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
    setModalOpen(true)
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
    localStorage.removeItem(STORAGE_KEY)
  }

  const formattedMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        form,
        selectedPackage,
        lang,
        logoFile,
        productImages,
      }),
    [form, selectedPackage, lang, logoFile, productImages]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F9FC] text-[#0F172A]">
        <Navbar lang={lang} setLang={setLang} t={t} progress={progress} />

        <main>
          <HeroSection lang={lang} t={t} />

          {/* Wider container for 3-column Packages grid */}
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
              lang={lang}
              selectedPackage={selectedPackage}
              form={form}
              setField={setField}
              setSingleProductField={setSingleProductField}
              togglePayment={togglePayment}
              logoFile={logoFile}
              setLogoFile={setLogoFile}
              productImages={productImages}
              setProductImages={setProductImages}
              errors={errors}
              hasValidationAlert={hasValidationAlert}
              onSubmit={handleSubmit}
              onReset={handleReset}
              savedTime={savedTime}
            />
          </div>
        </main>

        <Footer t={t} />

        <ReviewModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          message={formattedMessage}
          t={t}
          lang={lang}
          form={form}
          selectedPackage={selectedPackage}
          logoFile={logoFile}
          productImages={productImages}
        />
      </div>
    </MotionConfig>
  )
}
