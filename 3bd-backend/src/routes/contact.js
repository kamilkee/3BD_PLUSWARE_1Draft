import pool from '../db/index.js'

export default async function contactRoutes(fastify) {

  fastify.post('/', async (request, reply) => {
    const { name, email, phone, subject, message } = request.body

    try {
      const result = await pool.query(
        `INSERT INTO contacts (name, email, phone, subject, message)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, created_at`,
        [name, email, phone, subject, message]
      )

      return reply.status(201).send({
        success: true,
        message: 'ส่งข้อความสำเร็จแล้ว',
        id: result.rows[0].id
      })

    } catch (err) {
      fastify.log.error(err)
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  fastify.get('/', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }
      const result = await pool.query(
        'SELECT * FROM contacts ORDER BY created_at DESC'
      )
      return reply.send(result.rows)
    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })

  fastify.delete('/:id', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      if (request.user.role !== 'admin') {
        return reply.status(403).send({ error: 'Forbidden' })
      }
      await pool.query('DELETE FROM contacts WHERE id = $1', [request.params.id])
      return reply.send({ success: true })
    } catch (err) {
      return reply.status(500).send({ error: 'Internal server error' })
    }
  })
}