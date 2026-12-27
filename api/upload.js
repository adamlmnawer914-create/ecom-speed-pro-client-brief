import { put } from '@vercel/blob'
import crypto from 'node:crypto'

const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
])

const MAX_BYTES = 4 * 1024 * 1024 // 4 MB per upload request

function sanitizeFileName(name = 'file.png') {
  return String(name)
    .replace(/[^\w.-]/g, '_')
    .slice(0, 80)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const { fileName, contentType, kind = 'product', base64 } = body

    if (!fileName || !base64 || typeof base64 !== 'string') {
      return res.status(400).json({ error: 'بيانات الملف غير مكتملة' })
    }

    const safeType = String(contentType || 'application/octet-stream').toLowerCase()
    if (!ALLOWED_TYPES.has(safeType)) {
      return res.status(400).json({ error: 'نوع الملف غير مدعوم. يرجى رفع صورة فقط.' })
    }

    const rawBase64 = base64.includes(',') ? base64.split(',')[1] : base64
    const buffer = Buffer.from(rawBase64, 'base64')
    if (buffer.length === 0 || buffer.length > MAX_BYTES) {
      return res.status(400).json({ error: 'حجم الصورة يتجاوز الحد المسموح (4MB)' })
    }

    const safeKind = ['logo', 'product', 'service', 'other'].includes(kind)
      ? kind
      : 'product'
    const safeName = sanitizeFileName(fileName)
    const token = crypto.randomBytes(12).toString('hex')
    const pathname = `briefs/${safeKind}/${Date.now()}-${token}-${safeName}`

    const blob = await put(pathname, buffer, {
      access: 'private',
      contentType: safeType,
      addRandomSuffix: false,
    })

    return res.status(200).json({
      ok: true,
      kind: safeKind,
      fileName: String(fileName).slice(0, 120),
      contentType: safeType,
      sizeBytes: buffer.length,
      pathname: blob.pathname,
      url: blob.url,
    })
  } catch (err) {
    console.error('Upload error:', err)
    return res.status(500).json({
      error: 'تعذر حفظ الصورة حالياً، يرجى المحاولة مجدداً.',
    })
  }
}
