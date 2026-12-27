import { get } from '@vercel/blob'
import { Readable } from 'node:stream'
import { requireAdmin } from '../_lib/auth.js'
import { ensureSchema } from '../_lib/db.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = requireAdmin(req, res)
  if (!session) return

  const attId = String(req.query?.id || '').trim()
  if (!attId) {
    return res.status(400).json({ error: 'معرف الملف مفقود.' })
  }

  try {
    const sql = await ensureSchema()
    const rows = await sql`
      SELECT id, file_name, content_type, blob_pathname
      FROM brief_attachments
      WHERE id = ${attId}
      LIMIT 1
    `
    if (rows.length === 0) {
      return res.status(404).json({ error: 'الملف غير موجود.' })
    }

    const att = rows[0]
    const result = await get(att.blob_pathname, { access: 'private' })
    if (!result || result.statusCode !== 200 || !result.stream) {
      return res.status(404).json({ error: 'تعذر العثور على الملف في مساحة التخزين.' })
    }

    res.setHeader(
      'Content-Type',
      att.content_type || 'application/octet-stream'
    )
    res.setHeader('Cache-Control', 'private, max-age=3600')
    const disposition = req.query?.download === '1' ? 'attachment' : 'inline'
    res.setHeader(
      'Content-Disposition',
      `${disposition}; filename="${encodeURIComponent(att.file_name)}"`
    )

    Readable.fromWeb(result.stream).pipe(res)
  } catch (err) {
    console.error('Private file stream error:', err)
    return res.status(500).json({ error: 'تعذر عرض الملف.' })
  }
}
