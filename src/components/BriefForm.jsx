import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Briefcase,
  Check,
  Image as ImageIcon,
  Layers,
  Loader2,
  MessageCircle,
  Package,
  Palette,
  RotateCcw,
  Sparkles,
  Truck,
  Upload,
  UserCheck,
  X,
} from 'lucide-react'
import { PACKAGES_META } from '../data/translations'
import { ACTIVITY_TYPES, PAYMENT_LABELS, SERVICE_MODES } from '../data/constants'
import MediaUploadZone from './MediaUploadZone'
import ColorSelector from './ColorSelector'

function SectionCard({ id, number, title, desc, icon: Icon, accent = 'green', children }) {
  const accentMap = {
    blue: {
      chip: 'bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]/20',
      bar: 'bg-[#2563EB]',
    },
    red: {
      chip: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20',
      bar: 'bg-[#DC2626]',
    },
    green: {
      chip: 'bg-[#ECFDF5] text-[#059669] border-[#059669]/20',
      bar: 'bg-[#059669]',
    },
  }
  const st = accentMap[accent] || accentMap.green

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 overflow-hidden rounded-[28px] border border-slate-200/85 bg-white shadow-[0_14px_38px_-24px_rgba(15,23,42,0.14)]"
    >
      <div className={`h-1.5 w-full ${st.bar}`} />
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-start gap-4 border-b border-slate-100 pb-5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${st.chip}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-black tracking-wider text-slate-400">
              {number}
            </div>
            <h3 className="text-lg font-black text-[#0F172A] sm:text-xl">{title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {desc}
            </p>
          </div>
        </div>
        {children}
      </div>
    </motion.section>
  )
}

function FieldLabel({ children, required, optional, badge, t }) {
  return (
    <label className="mb-1.5 flex flex-wrap items-center gap-2 text-sm font-bold text-[#0F172A]">
      <span>{children}</span>
      {required && (
        <span className="rounded-full bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold text-[#DC2626]">
          {t.requiredTag}
        </span>
      )}
      {optional && (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
          {t.optionalTag}
        </span>
      )}
      {badge && (
        <span className="rounded-full border border-[#059669]/20 bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#059669]">
          {badge}
        </span>
      )}
    </label>
  )
}

function ErrorText({ message }) {
  if (!message) return null
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  )
}

export default function BriefForm({
  t,
  selectedPackage,
  activityType,
  setActivityType,
  form,
  setField,
  setSingleProductField,
  setServiceInfoField,
  togglePayment,
  logoFile,
  setLogoFile,
  productImages,
  setProductImages,
  errors,
  hasValidationAlert,
  submitError,
  isSubmitting,
  uploadStatusText,
  onSubmit,
  onReset,
}) {
  const logoInputRef = useRef(null)
  const pkg = PACKAGES_META[selectedPackage] || PACKAGES_META.business
  const pkgAccentColor =
    pkg.accent === 'blue' ? '#2563EB' : pkg.accent === 'red' ? '#DC2626' : '#059669'

  const includesProducts = activityType === 'products' || activityType === 'both'
  const includesServices = activityType === 'services' || activityType === 'both'

  const activityIcons = {
    products: Package,
    services: Briefcase,
    both: Layers,
  }

  const navItems = [
    { id: 'sec-client', label: t.sections.client, color: '#059669' },
    { id: 'sec-activity', label: t.sections.activity, color: '#2563EB' },
    { id: 'sec-details', label: t.sections.details, color: '#DC2626' },
    { id: 'sec-media', label: t.sections.media, color: '#059669' },
    { id: 'sec-colors', label: t.sections.colors, color: '#064E3B' },
  ]

  return (
    <form onSubmit={onSubmit} noValidate className="mt-10 space-y-6">
      {/* Compact Sticky Section Rail */}
      <div className="sticky top-[78px] z-30 -mx-1 rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.18)] backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
            <a
              href="#service-selector"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black text-white shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: pkgAccentColor }}
            >
              <span>{pkg.name}</span>
              <span>•</span>
              <span>
                {pkg.price} {t.currency}
              </span>
            </a>

            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-white hover:text-[#0F172A]"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onReset}
            className="hidden cursor-pointer items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-[#DC2626] lg:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetForm}
          </button>
        </div>
      </div>

      {/* Validation Alert */}
      <AnimatePresence>
        {(hasValidationAlert || submitError) && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3.5 text-sm font-bold text-[#DC2626]"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{submitError || t.validationErrorBanner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: Client & Brand Info */}
      <SectionCard
        id="sec-client"
        number="القسم 01"
        title={t.s1Title}
        desc={t.s1Desc}
        icon={UserCheck}
        accent="green"
      >
        {/* Moroccan Darija Policy Notice */}
        <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#10B981]/25 bg-[#ECFDF5]/80 px-4 py-3 text-xs font-semibold leading-relaxed text-[#064E3B]">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
          <span>{t.darijaNotice}</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <FieldLabel required t={t}>
              {t.fullName}
            </FieldLabel>
            <input
              id="field-fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              placeholder={t.fullNamePh}
              className={`brief-input ${errors.fullName ? 'error' : ''}`}
            />
            <ErrorText message={errors.fullName} />
          </div>

          <div>
            <FieldLabel required t={t}>
              {t.businessName}
            </FieldLabel>
            <input
              id="field-businessName"
              type="text"
              value={form.businessName}
              onChange={(e) => setField('businessName', e.target.value)}
              placeholder={t.businessNamePh}
              className={`brief-input ${errors.businessName ? 'error' : ''}`}
            />
            <ErrorText message={errors.businessName} />
          </div>

          <div className="md:col-span-2">
            <FieldLabel required t={t}>
              {t.whatsapp}
            </FieldLabel>
            <input
              id="field-whatsapp"
              type="tel"
              dir="ltr"
              value={form.whatsapp}
              onChange={(e) => setField('whatsapp', e.target.value)}
              placeholder={t.whatsappPh}
              className={`brief-input text-start ${errors.whatsapp ? 'error' : ''}`}
            />
            <ErrorText message={errors.whatsapp} />
          </div>

          {/* Logo */}
          <div className="md:col-span-2">
            <FieldLabel optional t={t}>
              {t.logoLabel}
            </FieldLabel>
            <div className="mb-3 flex flex-wrap gap-2">
              {Object.entries(t.logoStatusOptions).map(([key, label]) => {
                const active = form.hasLogo === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setField('hasLogo', key)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-[#059669] bg-[#ECFDF5] text-[#059669]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-white'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            {form.hasLogo === 'have' && (
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*,.svg"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file && file.size <= 4 * 1024 * 1024) setLogoFile(file)
                    e.target.value = ''
                  }}
                />
                {!logoFile ? (
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-dashed border-[#059669]/35 bg-[#ECFDF5]/60 px-5 py-3 text-xs font-extrabold text-[#059669] transition hover:bg-[#ECFDF5]"
                  >
                    <Upload className="h-4 w-4" />
                    <span>{t.logoUploadTitle}</span>
                    <span className="font-medium text-slate-500">({t.logoUploadHint})</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-[#059669]/25 bg-[#ECFDF5] px-4 py-2.5">
                    <Check className="h-4 w-4 text-[#059669]" />
                    <span className="max-w-[220px] truncate text-xs font-bold text-[#0F172A]">
                      {logoFile.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLogoFile(null)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DC2626]/20 bg-white px-2 py-0.5 text-[11px] font-bold text-[#DC2626]"
                    >
                      <X className="h-3 w-3" />
                      {t.logoRemove}
                    </button>
                  </div>
                )}
              </div>
            )}

            <input
              type="text"
              value={form.logoNotes}
              onChange={(e) => setField('logoNotes', e.target.value)}
              placeholder={t.logoNotesPh}
              className="brief-input mt-3"
            />
          </div>
        </div>
      </SectionCard>

      {/* SECTION 2: Activity Type Switcher */}
      <SectionCard
        id="sec-activity"
        number="القسم 02"
        title={t.sActivityTitle}
        desc={t.sActivityDesc}
        icon={Layers}
        accent="blue"
      >
        <div className="grid gap-3 md:grid-cols-3">
          {Object.values(ACTIVITY_TYPES).map((item) => {
            const active = activityType === item.id
            const Icon = activityIcons[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivityType(item.id)}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-start transition-all ${
                  active
                    ? 'border-[#059669] bg-[#ECFDF5]/80 shadow-[0_12px_26px_-16px_rgba(5,150,105,0.45)]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
                aria-pressed={active}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active
                        ? 'bg-[#059669] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                      active
                        ? 'border-[#059669] bg-[#059669] text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                </div>
                <div className="text-sm font-black text-[#0F172A]">{item.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {item.desc}
                </p>
              </button>
            )
          })}
        </div>
      </SectionCard>

      {/* SECTION 3: Dynamic Product and/or Service Details */}
      <div id="sec-details" className="scroll-mt-28 space-y-6">
        <AnimatePresence mode="popLayout">
          {includesProducts && (
            <motion.div
              key="products-block"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <SectionCard
                id="sec-products"
                number={includesServices ? 'القسم 03 — المنتجات' : 'القسم 03'}
                title={t.sProductsTitle}
                desc={t.sProductsDesc}
                icon={Package}
                accent="red"
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <FieldLabel required t={t}>
                      {t.productName}
                    </FieldLabel>
                    <input
                      id="field-singleProductName"
                      type="text"
                      value={form.singleProduct.name}
                      onChange={(e) => setSingleProductField('name', e.target.value)}
                      placeholder={t.productNamePh}
                      className={`brief-input ${errors.singleProductName ? 'error' : ''}`}
                    />
                    <ErrorText message={errors.singleProductName} />
                  </div>

                  <div>
                    <FieldLabel required t={t}>
                      {t.price}
                    </FieldLabel>
                    <input
                      id="field-singleProductPrice"
                      type="text"
                      value={form.singleProduct.price}
                      onChange={(e) => setSingleProductField('price', e.target.value)}
                      placeholder={t.pricePh}
                      className={`brief-input ${errors.singleProductPrice ? 'error' : ''}`}
                    />
                    <ErrorText message={errors.singleProductPrice} />
                  </div>

                  <div>
                    <FieldLabel optional t={t}>
                      {t.discountPrice}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.singleProduct.discountPrice}
                      onChange={(e) =>
                        setSingleProductField('discountPrice', e.target.value)
                      }
                      placeholder={t.discountPricePh}
                      className="brief-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel optional t={t}>
                      {t.bundles}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.singleProduct.bundles}
                      onChange={(e) => setSingleProductField('bundles', e.target.value)}
                      placeholder={t.bundlesPh}
                      className="brief-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel required t={t}>
                      {t.description}
                    </FieldLabel>
                    <textarea
                      id="field-singleProductDesc"
                      rows={3}
                      value={form.singleProduct.description}
                      onChange={(e) =>
                        setSingleProductField('description', e.target.value)
                      }
                      placeholder={t.descriptionPh}
                      className={`brief-input resize-y ${errors.singleProductDesc ? 'error' : ''}`}
                    />
                    <ErrorText message={errors.singleProductDesc} />
                  </div>

                  <div>
                    <FieldLabel optional t={t}>
                      {t.features}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.singleProduct.features}
                      onChange={(e) => setSingleProductField('features', e.target.value)}
                      placeholder={t.featuresPh}
                      className="brief-input"
                    />
                  </div>

                  <div>
                    <FieldLabel optional t={t}>
                      {t.usp}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.singleProduct.usp}
                      onChange={(e) => setSingleProductField('usp', e.target.value)}
                      placeholder={t.uspPh}
                      className="brief-input"
                    />
                  </div>
                </div>

                {/* Delivery Question */}
                <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/75 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#059669] shadow-sm border border-slate-200">
                        <Truck className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-[#0F172A]">
                          {t.deliveryQuestion}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {[
                        { val: 'yes', label: t.yes },
                        { val: 'no', label: t.no },
                      ].map((opt) => {
                        const active = form.hasDelivery === opt.val
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setField('hasDelivery', opt.val)}
                            className={`cursor-pointer rounded-full border-2 px-5 py-2 text-xs font-extrabold transition ${
                              active
                                ? 'border-[#059669] bg-[#059669] text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <AnimatePresence>
                    {form.hasDelivery === 'yes' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 grid gap-4 border-t border-slate-200/80 pt-5 md:grid-cols-2">
                          <div className="md:col-span-2">
                            <FieldLabel required t={t}>
                              {t.deliveryCities}
                            </FieldLabel>
                            <input
                              id="field-deliveryCities"
                              type="text"
                              value={form.deliveryCities}
                              onChange={(e) => setField('deliveryCities', e.target.value)}
                              placeholder={t.deliveryCitiesPh}
                              className={`brief-input ${errors.deliveryCities ? 'error' : ''}`}
                            />
                            <ErrorText message={errors.deliveryCities} />
                          </div>

                          <div>
                            <FieldLabel required t={t}>
                              {t.deliveryCost}
                            </FieldLabel>
                            <input
                              id="field-deliveryCost"
                              type="text"
                              value={form.deliveryCost}
                              onChange={(e) => setField('deliveryCost', e.target.value)}
                              placeholder={t.deliveryCostPh}
                              className={`brief-input ${errors.deliveryCost ? 'error' : ''}`}
                            />
                            <ErrorText message={errors.deliveryCost} />
                          </div>

                          <div>
                            <FieldLabel required t={t}>
                              {t.deliveryDuration}
                            </FieldLabel>
                            <input
                              id="field-deliveryDuration"
                              type="text"
                              value={form.deliveryDuration}
                              onChange={(e) =>
                                setField('deliveryDuration', e.target.value)
                              }
                              placeholder={t.deliveryDurationPh}
                              className={`brief-input ${errors.deliveryDuration ? 'error' : ''}`}
                            />
                            <ErrorText message={errors.deliveryDuration} />
                          </div>

                          <div className="md:col-span-2" id="field-paymentMethods">
                            <FieldLabel required t={t}>
                              {t.paymentMethodsLabel}
                            </FieldLabel>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(PAYMENT_LABELS).map(([key, label]) => {
                                const selected = form.paymentMethods.includes(key)
                                return (
                                  <button
                                    key={key}
                                    type="button"
                                    onClick={() => togglePayment(key)}
                                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition ${
                                      selected
                                        ? 'border-[#059669] bg-[#ECFDF5] text-[#059669]'
                                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                                    }`}
                                  >
                                    <span
                                      className={`flex h-4 w-4 items-center justify-center rounded-full ${
                                        selected
                                          ? 'bg-[#059669] text-white'
                                          : 'bg-slate-200'
                                      }`}
                                    >
                                      {selected && (
                                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                                      )}
                                    </span>
                                    {label}
                                  </button>
                                )
                              })}
                            </div>
                            <ErrorText message={errors.paymentMethods} />
                            <input
                              type="text"
                              value={form.paymentNotes}
                              onChange={(e) => setField('paymentNotes', e.target.value)}
                              placeholder={t.paymentNotesPh}
                              className="brief-input mt-3"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SectionCard>
            </motion.div>
          )}

          {includesServices && (
            <motion.div
              key="services-block"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <SectionCard
                id="sec-services"
                number={includesProducts ? 'القسم 03 — الخدمات' : 'القسم 03'}
                title={t.sServicesTitle}
                desc={t.sServicesDesc}
                icon={Briefcase}
                accent="blue"
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <FieldLabel required t={t}>
                      {t.serviceName}
                    </FieldLabel>
                    <input
                      id="field-serviceName"
                      type="text"
                      value={form.serviceInfo.name}
                      onChange={(e) => setServiceInfoField('name', e.target.value)}
                      placeholder={t.serviceNamePh}
                      className={`brief-input ${errors.serviceName ? 'error' : ''}`}
                    />
                    <ErrorText message={errors.serviceName} />
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel required t={t}>
                      {t.serviceDesc}
                    </FieldLabel>
                    <textarea
                      id="field-serviceDesc"
                      rows={3}
                      value={form.serviceInfo.description}
                      onChange={(e) =>
                        setServiceInfoField('description', e.target.value)
                      }
                      placeholder={t.serviceDescPh}
                      className={`brief-input resize-y ${errors.serviceDesc ? 'error' : ''}`}
                    />
                    <ErrorText message={errors.serviceDesc} />
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel optional t={t}>
                      {t.serviceFeatures}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.serviceInfo.features}
                      onChange={(e) => setServiceInfoField('features', e.target.value)}
                      placeholder={t.serviceFeaturesPh}
                      className="brief-input"
                    />
                  </div>

                  <div>
                    <FieldLabel optional t={t}>
                      {t.servicePrice}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.serviceInfo.price}
                      onChange={(e) => setServiceInfoField('price', e.target.value)}
                      placeholder={t.servicePricePh}
                      className="brief-input"
                    />
                  </div>

                  <div>
                    <FieldLabel optional t={t}>
                      {t.serviceAreas}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.serviceInfo.areas}
                      onChange={(e) => setServiceInfoField('areas', e.target.value)}
                      placeholder={t.serviceAreasPh}
                      className="brief-input"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel optional t={t}>
                      {t.serviceModeLabel}
                    </FieldLabel>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(SERVICE_MODES).map(([key, label]) => {
                        const active = form.serviceInfo.mode === key
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setServiceInfoField('mode', key)}
                            className={`cursor-pointer rounded-full border-2 px-4 py-2 text-xs font-extrabold transition ${
                              active
                                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <FieldLabel optional t={t}>
                      {t.serviceBookingLabel}
                    </FieldLabel>
                    <input
                      type="text"
                      value={form.serviceInfo.bookingMethod}
                      onChange={(e) =>
                        setServiceInfoField('bookingMethod', e.target.value)
                      }
                      placeholder={t.serviceBookingPh}
                      className="brief-input"
                    />
                  </div>
                </div>
              </SectionCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Package-specific extras (BUSINESS & PRO) */}
        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <FieldLabel optional t={t}>
                {t.landingGoal}
              </FieldLabel>
              <input
                type="text"
                value={form.landingGoal}
                onChange={(e) => setField('landingGoal', e.target.value)}
                placeholder={t.landingGoalPh}
                className="brief-input"
              />
            </div>

            {(selectedPackage === 'business' || selectedPackage === 'pro') && (
              <>
                <div className="md:col-span-2">
                  <FieldLabel
                    optional
                    badge={`${pkg.name} • ${t.packageExtrasBadge}`}
                    t={t}
                  >
                    {t.testimonialsLabel}
                  </FieldLabel>
                  <textarea
                    rows={3}
                    value={form.testimonials}
                    onChange={(e) => setField('testimonials', e.target.value)}
                    placeholder={t.testimonialsPh}
                    className="brief-input resize-y"
                  />
                </div>
                <div className="md:col-span-2">
                  <FieldLabel
                    optional
                    badge={`${pkg.name} • ${t.packageExtrasBadge}`}
                    t={t}
                  >
                    {t.faqLabel}
                  </FieldLabel>
                  <textarea
                    rows={3}
                    value={form.faq}
                    onChange={(e) => setField('faq', e.target.value)}
                    placeholder={t.faqPh}
                    className="brief-input resize-y"
                  />
                </div>
              </>
            )}

            {selectedPackage === 'pro' && (
              <div className="md:col-span-2">
                <FieldLabel optional badge={`PRO • ${t.packageExtrasBadge}`} t={t}>
                  {t.seoAnalyticsLabel}
                </FieldLabel>
                <input
                  type="text"
                  value={form.seoAnalytics}
                  onChange={(e) => setField('seoAnalytics', e.target.value)}
                  placeholder={t.seoAnalyticsPh}
                  className="brief-input"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 4: Images & Attachments */}
      <SectionCard
        id="sec-media"
        number="القسم 04"
        title={t.s3Title}
        desc={t.s3Desc}
        icon={ImageIcon}
        accent="green"
      >
        <MediaUploadZone
          t={t}
          form={form}
          setField={setField}
          logoFile={logoFile}
          productImages={productImages}
          setProductImages={setProductImages}
        />
      </SectionCard>

      {/* SECTION 5: 10 Color Palettes + Custom Colors + Links */}
      <SectionCard
        id="sec-colors"
        number="القسم 05"
        title={t.sColorsTitle}
        desc={t.sColorsDesc}
        icon={Palette}
        accent="green"
      >
        <ColorSelector form={form} setField={setField} t={t} />

        <div className="mt-7 grid gap-5 border-t border-slate-100 pt-6 md:grid-cols-2">
          <div>
            <FieldLabel optional t={t}>
              {t.socialLinks}
            </FieldLabel>
            <textarea
              rows={4}
              value={form.socialLinks}
              onChange={(e) => setField('socialLinks', e.target.value)}
              placeholder={t.socialLinksPh}
              className="brief-input resize-y"
            />
          </div>

          <div>
            <FieldLabel optional t={t}>
              {t.designReferences}
            </FieldLabel>
            <textarea
              rows={4}
              value={form.designReferences}
              onChange={(e) => setField('designReferences', e.target.value)}
              placeholder={t.designReferencesPh}
              className="brief-input resize-y"
            />
          </div>

          <div className="md:col-span-2">
            <FieldLabel optional t={t}>
              {t.extraNotes}
            </FieldLabel>
            <textarea
              rows={3}
              value={form.extraNotes}
              onChange={(e) => setField('extraNotes', e.target.value)}
              placeholder={t.extraNotesPh}
              className="brief-input resize-y"
            />
          </div>
        </div>
      </SectionCard>

      {/* FINAL SUBMIT BAR */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden rounded-[30px] border border-[#059669]/30 bg-[#064E3B] p-6 text-white shadow-[0_24px_60px_-20px_rgba(6,78,59,0.45)] sm:p-9"
      >
        <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#10B981]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-[#34D399]/20 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-white">
              <span className="h-2 w-2 rounded-full bg-[#6EE7B7]" />
              <span>
                {t.selectedBadge}: {pkg.name} — {pkg.price} {t.currency}
              </span>
            </div>
            <h3 className="text-xl font-black sm:text-2xl">{t.readyToSendTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
              {t.readyToSendDesc}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#6EE7B7]">
              {uploadStatusText || t.submitSubNote}
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#10B981] px-7 py-4 text-sm font-black text-[#064E3B] shadow-[0_14px_34px_-10px_rgba(16,185,129,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399] disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:text-base"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>{t.submittingBtn}</span>
              </>
            ) : (
              <>
                <MessageCircle className="h-5 w-5" />
                <span>{t.submitBtn}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </form>
  )
}
