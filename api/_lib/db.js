import { neon } from '@neondatabase/serverless'

let _sql = null
let _schemaReady = false

export function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL is not configured')
  }
  if (!_sql) {
    _sql = neon(url)
  }
  return _sql
}

export async function ensureSchema() {
  const sql = getSql()
  if (_schemaReady) return sql

  await sql`
    CREATE TABLE IF NOT EXISTS brief_orders (
      id TEXT PRIMARY KEY,
      order_code TEXT UNIQUE NOT NULL,
      package_id TEXT NOT NULL,
      package_price INTEGER NOT NULL,
      activity_type TEXT NOT NULL,
      full_name TEXT NOT NULL,
      business_name TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      payload_json JSONB NOT NULL,
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS brief_attachments (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES brief_orders(id) ON DELETE CASCADE,
      kind TEXT NOT NULL DEFAULT 'product',
      file_name TEXT NOT NULL,
      content_type TEXT NOT NULL DEFAULT 'application/octet-stream',
      size_bytes INTEGER NOT NULL DEFAULT 0,
      blob_pathname TEXT NOT NULL,
      blob_url TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS brief_status_logs (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES brief_orders(id) ON DELETE CASCADE,
      old_status TEXT,
      new_status TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`CREATE INDEX IF NOT EXISTS idx_brief_orders_status ON brief_orders(status)`
  await sql`CREATE INDEX IF NOT EXISTS idx_brief_orders_created ON brief_orders(created_at DESC)`
  await sql`CREATE INDEX IF NOT EXISTS idx_brief_attachments_order ON brief_attachments(order_id)`
  await sql`CREATE INDEX IF NOT EXISTS idx_brief_status_logs_order ON brief_status_logs(order_id)`

  _schemaReady = true
  return sql
}

export function generateId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 10)
  return `${prefix}_${Date.now().toString(36)}_${rand}`
}

export function generateOrderCode() {
  const now = new Date()
  const yy = String(now.getFullYear()).slice(-2)
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let rand = ''
  for (let i = 0; i < 4; i++) {
    rand += chars[Math.floor(Math.random() * chars.length)]
  }
  return `ESP-${yy}${mm}-${rand}`
}
