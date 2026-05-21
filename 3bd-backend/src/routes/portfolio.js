import pool from '../db/index.js'

export default async function portfolioRoutes(fastify) {

  // ── ดู Portfolio ทั้งหมด (Public) ─────────────
  fastify.get('/', async (request, reply) => {
    try {
      const result = await pool.query(
        'SELECT * FROM portfolio ORDER BY created_at DESC'
      )
      return reply.send(result.rows)
    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── ดู Portfolio เดียว (Public) ───────────────
  fastify.get('/:id', async (request, reply) => {
    try {
      const result = await pool.query(
        'SELECT * FROM portfolio WHERE id = $1', [request.params.id]
      )
      if (result.rows.length === 0) {
        return reply.status(404).send({ error: 'Not found' })
      }
      return reply.send(result.rows[0])
    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── เพิ่ม Portfolio (Admin only) ──────────────
  fastify.post('/', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      const { title, title_th, client, category, year, desc, tags, image_url } = request.body

      const result = await pool.query(
        `INSERT INTO portfolio (title, title_th, client, category, year, desc, tags, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [title, title_th, client, category, year, desc, tags, image_url]
      )

      return reply.status(201).send(result.rows[0])

    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── แก้ Portfolio (Admin only) ────────────────
  fastify.put('/:id', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      const { title, title_th, client, category, year, desc, tags, image_url } = request.body

      const result = await pool.query(
        `UPDATE portfolio 
         SET title=$1, title_th=$2, client=$3, category=$4, 
             year=$5, desc=$6, tags=$7, image_url=$8, updated_at=NOW()
         WHERE id=$9
         RETURNING *`,
        [title, title_th, client, category, year, desc, tags, image_url, request.params.id]
      )

      return reply.send(result.rows[0])

    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── ลบ Portfolio (Admin only) ─────────────────
  fastify.delete('/:id', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      await pool.query('DELETE FROM portfolio WHERE id = $1', [request.params.id])
      return reply.send({ success: true })

    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })
}