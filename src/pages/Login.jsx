import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export default function Login() {
  const { login, googleLogin } = useAuth()
  const navigate = useNavigate()
  const googleButtonRef = useRef(null)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const goToDashboard = useCallback((user) => {
    if (user.role === 'admin') navigate('/dashboard/admin')
    else if (user.role === 'staff') navigate('/dashboard/staff')
    else navigate('/dashboard/customer')
  }, [navigate])

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleButtonRef.current) return

    const renderGoogleButton = () => {
      if (!window.google || !googleButtonRef.current) return

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async ({ credential }) => {
          setLoading(true)
          setError('')
          try {
            const user = await googleLogin(credential)
            goToDashboard(user)
          } catch {
            setError('Google sign-in failed. Please try again.')
          } finally {
            setLoading(false)
          }
        },
      })

      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        width: googleButtonRef.current.offsetWidth,
      })
    }

    if (window.google) {
      renderGoogleButton()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = renderGoogleButton
    document.head.appendChild(script)
  }, [goToDashboard, googleLogin])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const user = await login(form.email, form.password)
      goToDashboard(user)
    } catch {
      setError('Email or password is incorrect.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-page__panel">
        <div className="login-page__brand">
          <img src="/brand-logo-wing.png" alt="3BD Plusware" />
          <h1>Secure Access Portal</h1>
          <p>Sign in to manage 3BD Plusware services.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-page__form">
          {error && <div className="login-page__error">{error}</div>}

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              placeholder="email@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              placeholder="Password"
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="login-page__divider">or</div>

        <div className="login-page__google" ref={googleButtonRef}>
          {!GOOGLE_CLIENT_ID && (
            <p>
              Add <code>VITE_GOOGLE_CLIENT_ID</code> to enable Google sign-in.
            </p>
          )}
        </div>

        <a className="login-page__back" href="/">
          Back to home
        </a>
      </div>
    </div>
  )
}
