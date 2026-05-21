import pool from '../db/index.js'

export default async function servicesRoutes(fastify) {

  // ── ดู Services ทั้งหมด (Public) ──────────────
  fastify.get('/', async (request, reply) => {
    try {
      const result = await pool.query(
        'SELECT * FROM services ORDER BY order_num ASC'
      )
      return reply.send(result.rows)
    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── ดู Service เดียว (Public) ──────────────────
  fastify.get('/:id', async (request, reply) => {
    try {
      const result = await pool.query(
        'SELECT * FROM services WHERE id = $1', [request.params.id]
      )
      if (result.rows.length === 0) {
        return reply.status(404).send({ error: 'Not found' })
      }
      return reply.send(result.rows[0])
    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── เพิ่ม Service (Admin only) ─────────────────
  fastify.post('/', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      const { title, title_th, desc, desc_th, icon, tags, order_num, coming_soon } = request.body

      const result = await pool.query(
        `INSERT INTO services (title, title_th, desc, desc_th, icon, tags, order_num, coming_soon)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [title, title_th, desc, desc_th, icon, tags, order_num, coming_soon]
      )

      return reply.status(201).send(result.rows[0])

    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── แก้ Service (Admin only) ───────────────────
  fastify.put('/:id', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      const { title, title_th, desc, desc_th, icon, tags, order_num, coming_soon } = request.body

      const result = await pool.query(
        `UPDATE services 
         SET title=$1, title_th=$2, desc=$3, desc_th=$4,
             icon=$5, tags=$6, order_num=$7, coming_soon=$8, updated_at=NOW()
         WHERE id=$9
         RETURNING *`,
        [title, title_th, desc, desc_th, icon, tags, order_num, coming_soon, request.params.id]
      )

      return reply.send(result.rows[0])

    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  // ── ลบ Service (Admin only) ────────────────────
  fastify.delete('/:id', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }

      await pool.query('DELETE FROM services WHERE id = $1', [request.params.id])
      return reply.send({ success: true })

    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })
}