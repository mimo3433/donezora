import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, hasRequiredKeys } from '../firebase/config'
import useTheme from '../context/useTheme'
import logo from '../assets/donezora-logo.svg'

function Signup() {
  const { theme, gradient } = useTheme()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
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
    if (password.length < 6) {
      setError('Password should be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.')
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
      <form className="card auth-card" onSubmit={handleSignup}>
        <div className="auth-brand">
          <img src={logo} alt="Donezora logo" className="auth-logo" />
          <span>Donezora</span>
        </div>
        <h2>Create account</h2>
        <p>Start organizing your work with Donezora.</p>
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
            autoComplete="new-password"
          />
        </label>
        <button className="btn active" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Sign up'}
        </button>
        <p className="muted">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Signup
