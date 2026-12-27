import { MessageCircle } from 'lucide-react'
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../utils/whatsapp'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ t }) {
  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <div>
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#059669]" />
            <span className="text-sm font-black tracking-tight text-[#0F172A]">
              ECOM SPEED PRO — LANDING PAGES
            </span>
          </div>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500">
            {t.footerNote}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2.5 sm:items-end">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-4 py-2 text-xs font-extrabold text-[#059669] transition-colors hover:bg-[#059669] hover:text-white"
            dir="ltr"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{WHATSAPP_DISPLAY}</span>
          </a>
          <p className="text-[11px] font-medium text-slate-400">
            © {CURRENT_YEAR} ECOM SPEED PRO. {t.footerRights}
          </p>
        </div>
      </div>
    </footer>
  )
}
