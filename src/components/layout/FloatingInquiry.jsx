import { useState } from 'react'
import { sendContact } from '../../api'

export default function FloatingInquiry() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendContact({
        ...form,
        phone: '',
        subject: 'Website quick inquiry',
      })
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <aside className={`floating-inquiry ${open ? 'floating-inquiry--open' : ''}`}>
      {open && (
        <form className="floating-inquiry__panel" onSubmit={handleSubmit}>
          <div>
            <h2>Quick inquiry</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close inquiry form">
              ×
            </button>
          </div>

          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Name"
            required
          />
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="Email"
            required
          />
          <textarea
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            placeholder="Type your question..."
            rows="4"
            required
          />
          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send'}
          </button>
          {status === 'sent' && <p>Message sent. We will contact you soon.</p>}
          {status === 'error' && <p>Please try again or use the contact form.</p>}
        </form>
      )}

      <button className="floating-inquiry__trigger" type="button" onClick={() => setOpen((current) => !current)}>
        {open ? 'Close' : 'Ask us'}
      </button>
    </aside>
  )
}
