import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Mock Database
const telemetryData = {
  irrigation: {
    status: 'OPTIMAL',
    moistureLevels: [
      { sector: 'A1', level: 72 },
      { sector: 'B4', level: 65 },
      { sector: 'C2', level: 81 },
    ],
    lastCycle: '2026-03-29T10:00:00Z',
  },
  waterUsage: {
    dailyTotal: 12450, // in liters
    peakTime: '14:00',
    reservoirLevel: 85, // percentage
  },
}

// REST Endpoints
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

app.get('/api/telemetry', (_req, res) => {
  res.json(telemetryData)
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  // Simple mock login
  if (email && password) {
    res.json({
      success: true,
      user: {
        id: '1',
        name: email.split('@')[0],
        email: email,
        role: 'admin'
      },
      token: 'mock-jwt-token'
    })
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
