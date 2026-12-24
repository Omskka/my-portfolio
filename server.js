import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Resend } from 'resend'

const app = express()
const port = process.env.PORT || 4173
const recipient = process.env.CONTACT_TO_EMAIL || 'omermuratkirca@gmail.com'
const sender = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'

app.use(express.json({ limit: '32kb' }))

app.post('/api/contact', async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : ''
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : ''

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please complete every field.' })
  }

  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return res.status(400).json({ error: 'One or more fields are too long.' })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(503).json({ error: 'Email delivery is not configured.' })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    })[character])

  try {
    const { error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      html: `
        <h2>New portfolio message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    })

    if (error) {
      console.error(error)
      return res.status(502).json({ error: 'The email could not be sent.' })
    }

    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error(error)
    return res.status(502).json({ error: 'The email could not be sent.' })
  }
})

if (process.env.NODE_ENV === 'production') {
  const root = path.dirname(fileURLToPath(import.meta.url))
  app.use(express.static(path.join(root, 'dist')))
  app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html')) {
      return res.sendFile(path.join(root, 'dist', 'index.html'))
    }
    return next()
  })
} else {
  const { createServer } = await import('vite')
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'spa',
  })
  app.use(vite.middlewares)
}

app.listen(port, () => {
  console.log(`Portfolio server running at http://localhost:${port}`)
})
