import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth, hasRequiredKeys } from '../firebase/config'
import useTheme from '../context/useTheme'
import logo from '../assets/donezora-logo.svg'

function Login() {
  const { theme, gradient } = useTheme()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    if (!hasRequiredKeys || !auth) {
      setError('Firebase is not configured yet. Add VITE_FIREBASE_* values in .env.')
      return
    }

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.')
      return
    }

    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const authStyle =
    theme.mode === 'gradient'
      ? { backgroundImage: gradient }
      : theme.mode === 'dark'
        ? { backgroundColor: '#0f1424' }
        : { backgroundColor: '#eef2ff' }

  return (
    <div className={`centered-page theme-${theme.mode}`} style={authStyle}>
      <form className="card auth-card" onSubmit={handleLogin}>
        <div className="auth-brand">
          <img src={logo} alt="Donezora logo" className="auth-logo" />
          <span>Donezora</span>
        </div>
        <h2>Welcome back</h2>
        <p>Log in to continue managing your tasks.</p>
        {error ? <p className="error">{error}</p> : null}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        <button className="btn active" type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <p className="muted">
          No account? <Link to="/signup">Create one</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
