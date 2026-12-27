import { useState } from 'react'
import { Check, Palette, Plus, X } from 'lucide-react'
import { COLOR_PRESETS } from '../data/constants'

function normalizeHex(raw) {
  const cleaned = String(raw || '').trim()
  if (!cleaned) return null
  const withHash = cleaned.startsWith('#') ? cleaned : `#${cleaned}`
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(withHash)) {
    return withHash.toUpperCase()
  }
  return null
}

export default function ColorSelector({ form, setField, t }) {
  const [hexInput, setHexInput] = useState('')
  const [hexError, setHexError] = useState('')

  const handleSelectPreset = (preset) => {
    const isSame = form.selectedColorPreset === preset.id
    if (isSame) {
      setField('selectedColorPreset', '')
      setField('selectedColorPresetName', '')
      setField('selectedColorPresetSwatches', [])
    } else {
      setField('selectedColorPreset', preset.id)
      setField('selectedColorPresetName', preset.name)
      setField('selectedColorPresetSwatches', preset.swatches)
    }
  }

  const handleAddHex = () => {
    const valid = normalizeHex(hexInput)
    if (!valid) {
      setHexError('يرجى إدخال كود HEX صحيح مثل #10B981')
      return
    }
    const existing = Array.isArray(form.customHexCodes) ? form.customHexCodes : []
    if (!existing.includes(valid)) {
      setField('customHexCodes', [...existing, valid])
    }
    setHexInput('')
    setHexError('')
  }

  const handleRemoveHex = (code) => {
    setField(
      'customHexCodes',
      (form.customHexCodes || []).filter((c) => c !== code)
    )
  }

  return (
    <div className="space-y-6">
      {/* 10 Visual Preset Color Palettes */}
      <div className="grid gap-3 sm:grid-cols-2">
        {COLOR_PRESETS.map((preset, idx) => {
          const active = form.selectedColorPreset === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-start transition-all ${
                active
                  ? 'border-[#059669] bg-[#ECFDF5]/70 shadow-[0_10px_24px_-14px_rgba(5,150,105,0.45)]'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
              }`}
              aria-pressed={active}
            >
              <div className="flex items-center gap-3">
                {/* Visual dual swatch preview */}
                <div className="flex h-11 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200/90 shadow-inner">
                  <span
                    className="h-full w-1/2"
                    style={{ backgroundColor: preset.swatches[0] }}
                  />
                  <span
                    className="h-full w-1/2"
                    style={{ backgroundColor: preset.swatches[1] }}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                    <span className="text-slate-400">{idx + 1}.</span>
                    <span>{preset.name}</span>
                  </div>
                  <div
                    className="mt-0.5 font-mono text-[10px] font-semibold text-slate-500"
                    dir="ltr"
                  >
                    {preset.hexText}
                  </div>
                </div>
              </div>

              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  active
                    ? 'border-[#059669] bg-[#059669] text-white'
                    : 'border-slate-300 bg-white text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Custom Colors Option (can be combined with any preset!) */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={Boolean(form.useCustomColors)}
            onChange={(e) => setField('useCustomColors', e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 accent-[#059669]"
          />
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
            <Palette className="h-4 w-4 text-[#059669]" />
            <span>{t.customColorsToggle}</span>
          </div>
        </label>

        {form.useCustomColors && (
          <div className="mt-4 space-y-4 border-t border-slate-200/80 pt-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
                {t.customColorNamesLabel}
              </label>
              <input
                type="text"
                value={form.customColorNames}
                onChange={(e) => setField('customColorNames', e.target.value)}
                placeholder={t.customColorNamesPh}
                className="brief-input"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
                {t.customHexLabel}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  dir="ltr"
                  value={hexInput}
                  onChange={(e) => {
                    setHexInput(e.target.value)
                    setHexError('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddHex()
                    }
                  }}
                  placeholder={t.customHexPh}
                  className="brief-input font-mono text-start"
                />
                <button
                  type="button"
                  onClick={handleAddHex}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#059669] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#047857]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.addHexBtn}</span>
                </button>
              </div>
              {hexError && (
                <p className="mt-1.5 text-xs font-bold text-[#DC2626]">{hexError}</p>
              )}

              {(form.customHexCodes || []).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {form.customHexCodes.map((code) => (
                    <span
                      key={code}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0F172A] shadow-sm"
                      dir="ltr"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-slate-200"
                        style={{ backgroundColor: code }}
                      />
                      <span className="font-mono">{code}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveHex(code)}
                        className="cursor-pointer text-slate-400 hover:text-[#DC2626]"
                        aria-label={`Remove ${code}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Extra color notes */}
      <input
        type="text"
        value={form.colorNotes}
        onChange={(e) => setField('colorNotes', e.target.value)}
        placeholder={t.colorNotesPh}
        className="brief-input"
      />
    </div>
  )
}
