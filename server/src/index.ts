import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'
import { fileURLToPath } from 'url'
import { limiter } from './middleware/rateLimiter.js'
import contactRoutes from './routes/contact.js'
import healthRoutes from './routes/health.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

app.use(helmet())
app.use(cors({ origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:5173' }))
app.use(express.json())
app.use(limiter)

app.get('/api', (req, res) => res.json({ status: 'Portfolio API running.' }))
app.use('/api', contactRoutes)
app.use('/api', healthRoutes)

// Serve frontend build in production
const clientDist = path.join(__dirname, '../../client/dist')
app.use(express.static(clientDist))

app.get('*', (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
  if (process.env.NODE_ENV !== 'production') {
    console.log('[Dev] Frontend: http://localhost:5173')
    console.log('[Dev] Backend:  http://localhost:3001')
  }
})
