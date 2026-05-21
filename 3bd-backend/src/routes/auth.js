import bcrypt from 'bcrypt'
import pool from '../db/index.js'

export default async function authRoutes(fastify) {

  // ── Register ──────────────────────────────────
  fastify.post('/register', async (request, reply) => {
    const { name, email, password, role = 'customer' } = request.body

    try {
      // เช็คว่า email ซ้ำไหม
      const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1', [email]
      )
      if (existing.rows.length > 0) {
        return reply.status(400).send({ error: 'Email already exists' })
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10)

      // สร้าง user
      const result = await pool.query(
        `INSERT INTO users (name, email, password, role) 
         VALUES ($1, $2, $3, $4) 
         RETURNING id, name, email, role`,
        [name, email, hashedPassword, role]
      )

      const user = result.rows[0]

      // สร้าง JWT token
      const token = fastify.jwt.sign({ 
        id: user.id, 
        email: user.email,
        role: user.role 
      })

      return reply.status(201).send({ token, user })

    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── Login ─────────────────────────────────────
  fastify.post('/login', async (request, reply) => {
    const { email, password } = request.body

    try {
      // หา user
      const result = await pool.query(
        'SELECT * FROM users WHERE email = $1', [email]
      )

      if (result.rows.length === 0) {
        return reply.status(401).send({ error: 'Invalid credentials' })
      }

      const user = result.rows[0]

      // เช็ค password
      const validPassword = await bcrypt.compare(password, user.password)
      if (!validPassword) {
        return reply.status(401).send({ error: 'Invalid credentials' })
      }

      // สร้าง JWT token
      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role
      })

      return reply.send({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      })

    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── Get Me (ต้อง Login) ───────────────────────
  fastify.post('/google', async (request, reply) => {
    const { credential } = request.body

    if (!process.env.GOOGLE_CLIENT_ID) {
      return reply.status(500).send({ error: 'Google sign-in is not configured' })
    }

    if (!credential) {
      return reply.status(400).send({ error: 'Missing Google credential' })
    }

    try {
      const googleResponse = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
      )

      if (!googleResponse.ok) {
        return reply.status(401).send({ error: 'Invalid Google credential' })
      }

      const profile = await googleResponse.json()

      if (profile.aud !== process.env.GOOGLE_CLIENT_ID) {
        return reply.status(401).send({ error: 'Invalid Google audience' })
      }

      if (profile.email_verified !== 'true' && profile.email_verified !== true) {
        return reply.status(401).send({ error: 'Google email is not verified' })
      }

      const existing = await pool.query(
        'SELECT id, name, email, role FROM users WHERE email = $1',
        [profile.email]
      )

      let user = existing.rows[0]

      if (!user) {
        const generatedPassword = await bcrypt.hash(`google:${profile.sub}:${Date.now()}`, 10)
        const created = await pool.query(
          `INSERT INTO users (name, email, password, role)
           VALUES ($1, $2, $3, $4)
           RETURNING id, name, email, role`,
          [profile.name || profile.email, profile.email, generatedPassword, 'customer']
        )
        user = created.rows[0]
      }

      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role,
      })

      return reply.send({ token, user })
    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  fastify.get('/me', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      const result = await pool.query(
        'SELECT id, name, email, role FROM users WHERE id = $1',
        [request.user.id]
      )
      return reply.send(result.rows[0])
    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

}
