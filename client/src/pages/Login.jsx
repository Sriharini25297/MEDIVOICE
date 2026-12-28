import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { roleHome } from '../utils/roleHome'
import Logo from '../components/Logo'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // already logged in: go straight to your own home page
  if (user) return <Navigate to={roleHome[user.role]} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const loggedIn = await login(email, password)
      navigate(loggedIn.mustChangePassword ? '/change-password' : roleHome[loggedIn.role])
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-form-wrap">
          <div className="login-brand">
            <Logo size={48} textSize="text-4xl" />
          </div>

          <form onSubmit={handleSubmit} className="mv-card login-card p-8 space-y-5">
            <div>
              <h2 className="mv-title" style={{ fontSize: '1.75rem' }}>Welcome back</h2>
              <p className="mv-subtitle">Log in to continue to MediVoice.</p>
            </div>

            <label className="input w-full">
              <Mail size={18} className="text-primary" />
              <input
                type="email"
                className="grow"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="input w-full">
              <Lock size={18} className="text-primary" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="grow"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#BE2D54]"
                aria-label="Show or hide password"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            {error && (
              <div className="rounded-xl bg-[#FFF1F5] border border-[#FBDDE5] text-[#BE2D54] text-sm px-4 py-3">
                {error}
              </div>
            )}

            <button type="submit" className="mv-btn-solid w-full" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-center text-sm text-[#BE2D54]">
              New patient?{' '}
              <Link to="/register" className="text-primary font-semibold">
                Register here
              </Link>
            </p>
            <p className="text-center text-xs text-[#BE2D54]">
              Doctors and pharmacists: use the credentials given by the admin.
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}