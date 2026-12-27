import {
  createSessionToken,
  setSessionCookie,
  verifyPassword,
} from '../_lib/auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const { password } = body

    if (!process.env.ADMIN_PASSWORD) {
      return res.status(500).json({
        error: 'لم يتم إعداد كلمة مرور الإدارة في متغيرات البيئة (ADMIN_PASSWORD).',
      })
    }

    if (!verifyPassword(password)) {
      return res.status(401).json({
        error: 'كلمة المرور غير صحيحة.',
      })
    }

    const token = createSessionToken('admin')
    setSessionCookie(res, token)
    return res.status(200).json({ ok: true, authenticated: true })
  } catch (err) {
    console.error('Login error:', err)
    return res.status(500).json({ error: 'تعذر تسجيل الدخول حالياً.' })
  }
}
