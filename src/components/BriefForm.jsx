import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  Image as ImageIcon,
  MessageCircle,
  Palette,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  Upload,
  UserCheck,
  X,
} from 'lucide-react'
import MediaUploadZone from './MediaUploadZone'

const COLOR_PRESETS = [
  { name: 'Blue + Red', primary: '#2563EB', secondary: '#DC2626' },
  { name: 'Emerald + Slate', primary: '#059669', secondary: '#0F172A' },
  { name: 'Royal + Gold', primary: '#1D4ED8', secondary: '#D97706' },
  { name: 'Crimson + Ink', primary: '#DC2626', secondary: '#0F172A' },
  { name: 'Mint + Blue', primary: '#10B981', secondary: '#2563EB' },
]

function SectionCard({ id, number, title, desc, icon: Icon, accent = 'blue', children }) {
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
  const st = accentMap[accent] || accentMap.blue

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

function FieldLabel({ children, required, optional, t }) {
  return (
    <label className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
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
  lang,
  service,
  form,
  setField,
  setSingleProductField,
  addProduct,
  removeProduct,
  updateProduct,
  togglePayment,
  logoFile,
  setLogoFile,
  productImages,
  setProductImages,
  errors,
  hasValidationAlert,
  onSubmit,
  onReset,
  savedTime,
}) {
  const logoInputRef = useRef(null)

  const navItems = [
    { id: 'sec-client', label: t.sections.client, color: '#2563EB' },
    { id: 'sec-products', label: t.sections.products, color: '#DC2626' },
    { id: 'sec-media', label: t.sections.media, color: '#059669' },
    { id: 'sec-delivery', label: t.sections.delivery, color: '#2563EB' },
    { id: 'sec-design', label: t.sections.design, color: '#DC2626' },
  ]

  return (
    <form onSubmit={onSubmit} noValidate className="mt-10 space-y-6">
      {/* Compact Sticky Section Rail + Autosave */}
      <div className="sticky top-[78px] z-30 -mx-1 rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.18)] backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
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

          <div className="hidden items-center gap-3 text-[11px] font-semibold text-slate-500 lg:flex">
            {savedTime && (
              <span className="inline-flex items-center gap-1.5 text-[#059669]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                {t.autosaveSaved}
              </span>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 text-slate-500 transition hover:text-[#DC2626]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.resetForm}
            </button>
          </div>
        </div>
      </div>

      {/* Validation Alert Banner */}
      <AnimatePresence>
        {hasValidationAlert && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3.5 text-sm font-bold text-[#DC2626]"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{t.validationErrorBanner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: Client & Business Info */}
      <SectionCard
        id="sec-client"
        number="SECTION 01"
        title={t.s1Title}
        desc={t.s1Desc}
        icon={UserCheck}
        accent="blue"
      >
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

          {/* Logo Selection & Upload */}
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
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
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
                    if (file) setLogoFile(file)
                    e.target.value = ''
                  }}
                />
                {!logoFile ? (
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-dashed border-[#2563EB]/35 bg-[#EFF6FF]/50 px-5 py-3 text-xs font-extrabold text-[#2563EB] transition hover:bg-[#EFF6FF]"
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#DC2626] border border-[#DC2626]/20"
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

      {/* SECTION 2: Dynamic Products / Offer */}
      <SectionCard
        id="sec-products"
        number="SECTION 02"
        title={service === 'landing' ? t.s2LandingTitle : t.s2StoreTitle}
        desc={service === 'landing' ? t.s2LandingDesc : t.s2StoreDesc}
        icon={service === 'landing' ? Sparkles : ShoppingBag}
        accent="red"
      >
        <AnimatePresence mode="wait">
          {service === 'landing' ? (
            <motion.div
              key="landing-fields"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid gap-5 md:grid-cols-2"
            >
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
                  onChange={(e) => setSingleProductField('discountPrice', e.target.value)}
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
                  rows={4}
                  value={form.singleProduct.description}
                  onChange={(e) => setSingleProductField('description', e.target.value)}
                  placeholder={t.descriptionPh}
                  className={`brief-input resize-y ${errors.singleProductDesc ? 'error' : ''}`}
                />
                <ErrorText message={errors.singleProductDesc} />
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

              <div>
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
            </motion.div>
          ) : (
            <motion.div
              key="ecommerce-fields"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <FieldLabel optional t={t}>
                    {t.storeCategories}
                  </FieldLabel>
                  <input
                    type="text"
                    value={form.storeCategories}
                    onChange={(e) => setField('storeCategories', e.target.value)}
                    placeholder={t.storeCategoriesPh}
                    className="brief-input"
                  />
                </div>
                <div>
                  <FieldLabel optional t={t}>
                    {t.storeSections}
                  </FieldLabel>
                  <input
                    type="text"
                    value={form.storeSections}
                    onChange={(e) => setField('storeSections', e.target.value)}
                    placeholder={t.storeSectionsPh}
                    className="brief-input"
                  />
                </div>
              </div>

              {errors.products && (
                <div
                  id="field-products"
                  className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-2.5"
                >
                  <ErrorText message={errors.products} />
                </div>
              )}

              <div className="space-y-4">
                {form.products.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#DC2626] border border-[#DC2626]/20">
                        {t.productItemLabel} {idx + 1}
                      </span>
                      {form.products.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProduct(prod.id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold text-[#DC2626] transition hover:bg-[#FEF2F2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {t.removeProduct}
                        </button>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <FieldLabel required={idx === 0} t={t}>
                          {t.productName}
                        </FieldLabel>
                        <input
                          type="text"
                          value={prod.name}
                          onChange={(e) => updateProduct(prod.id, 'name', e.target.value)}
                          placeholder={t.productNamePh}
                          className="brief-input"
                        />
                      </div>
                      <div>
                        <FieldLabel optional t={t}>
                          {t.category}
                        </FieldLabel>
                        <input
                          type="text"
                          value={prod.category}
                          onChange={(e) => updateProduct(prod.id, 'category', e.target.value)}
                          placeholder={t.categoryPh}
                          className="brief-input"
                        />
                      </div>
                      <div>
                        <FieldLabel required={idx === 0} t={t}>
                          {t.price}
                        </FieldLabel>
                        <input
                          type="text"
                          value={prod.price}
                          onChange={(e) => updateProduct(prod.id, 'price', e.target.value)}
                          placeholder={t.pricePh}
                          className="brief-input"
                        />
                      </div>
                      <div>
                        <FieldLabel optional t={t}>
                          {t.discountPrice}
                        </FieldLabel>
                        <input
                          type="text"
                          value={prod.discountPrice}
                          onChange={(e) =>
                            updateProduct(prod.id, 'discountPrice', e.target.value)
                          }
                          placeholder={t.discountPricePh}
                          className="brief-input"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <FieldLabel optional t={t}>
                          {t.variants}
                        </FieldLabel>
                        <input
                          type="text"
                          value={prod.variants}
                          onChange={(e) => updateProduct(prod.id, 'variants', e.target.value)}
                          placeholder={t.variantsPh}
                          className="brief-input"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <FieldLabel optional t={t}>
                          {t.description}
                        </FieldLabel>
                        <textarea
                          rows={2}
                          value={prod.description}
                          onChange={(e) =>
                            updateProduct(prod.id, 'description', e.target.value)
                          }
                          placeholder={t.descriptionPh}
                          className="brief-input resize-y"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addProduct}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#DC2626]/35 bg-[#FEF2F2]/40 px-4 py-3.5 text-sm font-extrabold text-[#DC2626] transition hover:bg-[#FEF2F2]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.addProduct}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SectionCard>

      {/* SECTION 3: Dedicated Media & Images Sending Mechanism */}
      <SectionCard
        id="sec-media"
        number="SECTION 03"
        title={t.s3Title}
        desc={t.s3Desc}
        icon={ImageIcon}
        accent="green"
      >
        <MediaUploadZone
          t={t}
          lang={lang}
          service={service}
          form={form}
          setField={setField}
          logoFile={logoFile}
          productImages={productImages}
          setProductImages={setProductImages}
        />
      </SectionCard>

      {/* SECTION 4: Delivery & Payment */}
      <SectionCard
        id="sec-delivery"
        number="SECTION 04"
        title={t.s4Title}
        desc={t.s4Desc}
        icon={Truck}
        accent="blue"
      >
        <div className="grid gap-5 md:grid-cols-2">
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

          <div className="md:col-span-2">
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

          <div className="md:col-span-2" id="field-paymentMethods">
            <FieldLabel required t={t}>
              {t.paymentMethodsLabel}
            </FieldLabel>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(t.paymentOptions).map(([key, label]) => {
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
                        selected ? 'bg-[#059669] text-white' : 'bg-slate-200'
                      }`}
                    >
                      {selected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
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
      </SectionCard>

      {/* SECTION 5: Design Colors, Language & Links */}
      <SectionCard
        id="sec-design"
        number="SECTION 05"
        title={t.s5Title}
        desc={t.s5Desc}
        icon={Palette}
        accent="red"
      >
        <div className="space-y-6">
          {/* Colors */}
          <div>
            <FieldLabel optional t={t}>
              {t.colorsLabel}
            </FieldLabel>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                <input
                  type="color"
                  value={form.primaryColor}
                  onChange={(e) => setField('primaryColor', e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">{t.primaryColor}</div>
                  <div className="font-mono text-xs text-slate-500" dir="ltr">
                    {form.primaryColor.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                <input
                  type="color"
                  value={form.secondaryColor}
                  onChange={(e) => setField('secondaryColor', e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">{t.secondaryColor}</div>
                  <div className="font-mono text-xs text-slate-500" dir="ltr">
                    {form.secondaryColor.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>

            {/* Suggested Presets */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500">{t.presetLabel}</span>
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setField('primaryColor', preset.primary)
                    setField('secondaryColor', preset.secondary)
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-slate-400"
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: preset.primary }}
                  />
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: preset.secondary }}
                  />
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>

            <input
              type="text"
              value={form.colorNotes}
              onChange={(e) => setField('colorNotes', e.target.value)}
              placeholder={t.colorNotesPh}
              className="brief-input mt-3"
            />
          </div>

          {/* Site Language */}
          <div>
            <FieldLabel optional t={t}>
              {t.siteLanguageLabel}
            </FieldLabel>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(t.siteLanguages).map(([key, label]) => {
                const active = form.siteLanguage === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setField('siteLanguage', key)}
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

          {/* Social Links & References */}
          <div className="grid gap-5 md:grid-cols-2">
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
          </div>

          {/* Extra Notes */}
          <div>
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

      {/* FINAL SUBMIT ACTION BAR */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden rounded-[30px] border border-[#059669]/25 bg-[#0F172A] p-6 text-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)] sm:p-9"
      >
        {/* Subtle tri-color explainer accent glows */}
        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#059669]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-36 w-36 rounded-full bg-[#2563EB]/25 blur-3xl" />
        <div className="pointer-events-none absolute top-4 left-1/3 h-20 w-20 rounded-full bg-[#DC2626]/20 blur-2xl" />

        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg">
            <h3 className="text-xl font-black sm:text-2xl">{t.readyToSendTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {t.readyToSendDesc}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#6EE7B7]">
              {t.submitSubNote}
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#059669] px-7 py-4 text-sm font-black text-white shadow-[0_14px_34px_-10px_rgba(16,185,129,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#10B981] sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t.submitBtn}</span>
          </button>
        </div>
      </motion.div>
    </form>
  )
}
