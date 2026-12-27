import { requireAdmin } from '../../_lib/auth.js'
import { ensureSchema, generateId } from '../../_lib/db.js'

const VALID_STATUSES = [
  'new',
  'reviewing',
  'awaiting_info',
  'in_progress',
  'completed',
  'rejected',
]

export default async function handler(req, res) {
  const session = requireAdmin(req, res)
  if (!session) return

  const orderId = String(req.query?.id || '').trim()
  if (!orderId) {
    return res.status(400).json({ error: 'معرف الطلب مفقود.' })
  }

  try {
    const sql = await ensureSchema()

    if (req.method === 'GET') {
      const orderRows = await sql`
        SELECT * FROM brief_orders WHERE id = ${orderId} LIMIT 1
      `
      if (orderRows.length === 0) {
        return res.status(404).json({ error: 'الطلب غير موجود.' })
      }

      const attachments = await sql`
        SELECT id, kind, file_name, content_type, size_bytes, created_at
        FROM brief_attachments
        WHERE order_id = ${orderId}
        ORDER BY created_at ASC
      `

      const logs = await sql`
        SELECT id, old_status, new_status, note, created_at
        FROM brief_status_logs
        WHERE order_id = ${orderId}
        ORDER BY created_at DESC
      `

      return res.status(200).json({
        order: orderRows[0],
        attachments,
        logs,
      })
    }

    if (req.method === 'PATCH') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
      const existing = await sql`
        SELECT id, status, admin_notes FROM brief_orders WHERE id = ${orderId} LIMIT 1
      `
      if (existing.length === 0) {
        return res.status(404).json({ error: 'الطلب غير موجود.' })
      }

      const current = existing[0]
      const nextStatus =
        body.status && VALID_STATUSES.includes(body.status)
          ? body.status
          : current.status
      const nextNotes =
        typeof body.admin_notes === 'string'
          ? body.admin_notes
          : current.admin_notes

      const updated = await sql`
        UPDATE brief_orders
        SET status = ${nextStatus},
            admin_notes = ${nextNotes},
            updated_at = NOW()
        WHERE id = ${orderId}
        RETURNING *
      `

      if (nextStatus !== current.status) {
        await sql`
          INSERT INTO brief_status_logs (id, order_id, old_status, new_status, note)
          VALUES (
            ${generateId('log')},
            ${orderId},
            ${current.status},
            ${nextStatus},
            ${String(body.status_note || 'تم تحديث حالة الطلب من لوحة التحكم')}
          )
        `
      }

      const logs = await sql`
        SELECT id, old_status, new_status, note, created_at
        FROM brief_status_logs
        WHERE order_id = ${orderId}
        ORDER BY created_at DESC
      `

      return res.status(200).json({
        ok: true,
        order: updated[0],
        logs,
      })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (err) {
    console.error('Admin order detail error:', err)
    return res.status(500).json({ error: 'تعذر تنفيذ العملية على الطلب.' })
  }
}
