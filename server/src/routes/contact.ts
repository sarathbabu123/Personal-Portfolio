import { Router } from 'express'
import { z } from 'zod'
import { contactLimiter } from '../middleware/rateLimiter.js'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

const router = Router()

router.post('/contact', contactLimiter, async (req, res) => {
  try {
    const parsed = contactSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Validation failed.' })
    }

    const { name, email, message } = parsed.data

    if (process.env.RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: process.env.EMAIL_TO || 'sarathbabu@example.com',
          subject: `Portfolio: New message from ${name}`,
          html: `<p><strong>${name}</strong> (${email}) says:</p><p>${message}</p>`,
        }),
      })
    }

    console.log(`[Contact] New message from ${name} (${email}): ${message}`)
    return res.status(200).json({ success: true, message: 'Message received.' })
  } catch (err: any) {
    console.error('Contact error:', err.message)
    return res.status(500).json({ error: 'Failed to process your message. Please try again.' })
  }
})

export default router
