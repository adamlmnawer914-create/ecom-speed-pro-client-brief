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

const STORAGE_KEY = 'ecom-speed-pro-client-brief-v1'

const createEmptyProduct = () => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  name: '',
  category: '',
  price: '',
  discountPrice: '',
  variants: '',
  description: '',
})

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
  storeCategories: '',
  storeSections: '',
  products: [createEmptyProduct()],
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

  const [service, setService] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return saved.service === 'ecommerce' ? 'ecommerce' : 'landing'
    } catch {
      return 'landing'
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
          products:
            Array.isArray(saved.form.products) && saved.form.products.length > 0
              ? saved.form.products
              : [createEmptyProduct()],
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
        JSON.stringify({ lang, service, form })
      )
    } catch {
      // ignore quota errors
    }
  }, [lang, service, form])

  // Calculate live completion percentage
  const progress = useMemo(() => {
    const checks = [
      form.fullName.trim().length > 1,
      form.businessName.trim().length > 1,
      form.whatsapp.trim().length >= 6,
      form.deliveryCities.trim().length > 1,
      form.deliveryCost.trim().length > 0,
      form.paymentMethods.length > 0,
      form.socialLinks.trim().length > 2 || form.designReferences.trim().length > 2,
      productImages.length > 0 || form.mediaLink.trim().length > 5 || !!logoFile,
    ]
    if (service === 'landing') {
      checks.push(
        form.singleProduct.name.trim().length > 1,
        form.singleProduct.price.trim().length > 0,
        form.singleProduct.description.trim().length > 3
      )
    } else {
      checks.push(
        form.products.some((p) => p.name.trim().length > 1),
        form.products.some((p) => p.price.trim().length > 0),
        form.storeCategories.trim().length > 0 || form.storeSections.trim().length > 0
      )
    }
    const done = checks.filter(Boolean).length
    return Math.round((done / checks.length) * 100)
  }, [form, service, productImages.length, logoFile])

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

  const addProduct = () => {
    setForm((prev) => ({
      ...prev,
      products: [...prev.products, createEmptyProduct()],
    }))
  }

  const removeProduct = (id) => {
    setForm((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }))
  }

  const updateProduct = (id, key, value) => {
    setForm((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, [key]: value } : p)),
    }))
    if (errors.products) {
      setErrors((prev) => ({ ...prev, products: undefined }))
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

    if (service === 'landing') {
      if (!form.singleProduct.name.trim()) {
        next.singleProductName = t.errors.singleProductName
      }
      if (!form.singleProduct.price.trim()) {
        next.singleProductPrice = t.errors.singleProductPrice
      }
      if (!form.singleProduct.description.trim()) {
        next.singleProductDesc = t.errors.singleProductDesc
      }
    } else {
      const hasValidProduct = form.products.some(
        (p) => p.name.trim() && p.price.trim()
      )
      if (!hasValidProduct) next.products = t.errors.products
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
        service,
        lang,
        logoFile,
        productImages,
      }),
    [form, service, lang, logoFile, productImages]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F9FC] text-[#0F172A]">
        <Navbar lang={lang} setLang={setLang} t={t} progress={progress} />

        <main>
          <HeroSection lang={lang} t={t} />

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ServiceSelector
              service={service}
              setService={(next) => {
                setService(next)
                setErrors({})
                setHasValidationAlert(false)
              }}
              t={t}
            />

            <BriefForm
              t={t}
              lang={lang}
              service={service}
              form={form}
              setField={setField}
              setSingleProductField={setSingleProductField}
              addProduct={addProduct}
              removeProduct={removeProduct}
              updateProduct={updateProduct}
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
          service={service}
          logoFile={logoFile}
          productImages={productImages}
        />
      </div>
    </MotionConfig>
  )
}
