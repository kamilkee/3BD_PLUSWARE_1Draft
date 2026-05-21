import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import dotenv from 'dotenv'

// Routes
import authRoutes from './routes/auth.js'
import contactRoutes from './routes/contact.js'
import portfolioRoutes from './routes/portfolio.js'
import servicesRoutes from './routes/services.js'
import newsRoutes from './routes/news.js'

dotenv.config()

const fastify = Fastify({
  logger: true
})

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean)

// ── Plugins ──────────────────────────────────────
await fastify.register(cors, {
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
})

await fastify.register(jwt, {
  secret: process.env.JWT_SECRET
})

// ── Auth Decorator ────────────────────────────────
fastify.decorate('authenticate', async (request, reply) => {
  try {
    await request.jwtVerify()
  } catch (err) {
    reply.status(401).send({ error: 'Unauthorized' })
  }
})

// ── Routes ────────────────────────────────────────
fastify.register(authRoutes, { prefix: '/api/auth' })
fastify.register(contactRoutes, { prefix: '/api/contact' })
fastify.register(portfolioRoutes, { prefix: '/api/portfolio' })
fastify.register(servicesRoutes, { prefix: '/api/services' })
fastify.register(newsRoutes, { prefix: '/api/news' })

// ── Health Check ──────────────────────────────────
fastify.get('/health', async () => {
  return { status: 'OK', timestamp: new Date() }
})

// ── Start Server ──────────────────────────────────
try {
  await fastify.listen({
    port: process.env.PORT || 4000,
    host: '0.0.0.0'
  })
  console.log(`🚀 Server running on port ${process.env.PORT || 4000}`)
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}
