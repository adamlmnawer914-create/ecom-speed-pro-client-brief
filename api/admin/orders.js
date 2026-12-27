import { requireAdmin } from '../_lib/auth.js'
import { ensureSchema } from '../_lib/db.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = requireAdmin(req, res)
  if (!session) return

  try {
    const sql = await ensureSchema()
    const { q = '', status = 'all', from = '', to = '' } = req.query || {}

    const statsRows = await sql`
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE status = 'new')::int AS new_count,
        COUNT(*) FILTER (WHERE status = 'reviewing')::int AS reviewing_count,
        COUNT(*) FILTER (WHERE status = 'awaiting_info')::int AS awaiting_info_count,
        COUNT(*) FILTER (WHERE status = 'in_progress')::int AS in_progress_count,
        COUNT(*) FILTER (WHERE status = 'completed')::int AS completed_count,
        COUNT(*) FILTER (WHERE status = 'rejected')::int AS rejected_count
      FROM brief_orders
    `

    const searchTerm = String(q || '').trim()
    const statusFilter = String(status || 'all').trim()
    const fromDate = String(from || '').trim()
    const toDate = String(to || '').trim()

    const pattern = searchTerm ? `%${searchTerm}%` : null
    const validStatuses = [
      'new',
      'reviewing',
      'awaiting_info',
      'in_progress',
      'completed',
      'rejected',
    ]
    const activeStatus = validStatuses.includes(statusFilter) ? statusFilter : null
    const fromTs = fromDate ? `${fromDate}T00:00:00.000Z` : null
    const toTs = toDate ? `${toDate}T23:59:59.999Z` : null

    const rows = await sql`
      SELECT
        o.id,
        o.order_code,
        o.package_id,
        o.package_price,
        o.activity_type,
        o.full_name,
        o.business_name,
        o.whatsapp,
        o.status,
        o.created_at,
        o.updated_at,
        (
          SELECT COUNT(*)::int FROM brief_attachments a WHERE a.order_id = o.id
        ) AS attachments_count
      FROM brief_orders o
      WHERE (${activeStatus}::text IS NULL OR o.status = ${activeStatus})
        AND (
          ${pattern}::text IS NULL
          OR o.full_name ILIKE ${pattern}
          OR o.business_name ILIKE ${pattern}
          OR o.order_code ILIKE ${pattern}
          OR o.whatsapp ILIKE ${pattern}
        )
        AND (${fromTs}::timestamptz IS NULL OR o.created_at >= ${fromTs}::timestamptz)
        AND (${toTs}::timestamptz IS NULL OR o.created_at <= ${toTs}::timestamptz)
      ORDER BY o.created_at DESC
      LIMIT 200
    `

    return res.status(200).json({
      stats: statsRows[0] || {
        total: 0,
        new_count: 0,
        reviewing_count: 0,
        awaiting_info_count: 0,
        in_progress_count: 0,
        completed_count: 0,
        rejected_count: 0,
      },
      orders: rows,
    })
  } catch (err) {
    console.error('Admin orders list error:', err)
    return res.status(500).json({ error: 'تعذر جلب قائمة الطلبات.' })
  }
}
