import { useState } from 'react'
import axios from 'axios'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password })
      localStorage.setItem('token', res.data.token)
      window.location.href = '/dashboard'
    } catch {
      setError('Wrong username or password.')
    }
    setLoading(false)
  }

  function handleKey(e) { if (e.key === 'Enter') handleLogin() }

  return (
    <div style={{ minHeight: '100vh', background: '#eaf8e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '48px', width: '100%', maxWidth: '420px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: '80px', height: '80px', margin: '0 auto 16px' }}>
  <img src="/logo.png" alt="CARD Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2d8019', marginBottom: '4px' }}>Admin Login</h1>
          <p style={{ color: '#999', fontSize: '14px' }}>CARD Kenya Staff Only</p>
        </div>

        {error && (
          <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Username</label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} onKeyDown={handleKey} placeholder="Enter username" style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '8px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKey} placeholder="Enter password" style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ textAlign: 'right', marginBottom: '24px' }}>
          <a href="/forgot-password" style={{ color: '#43b02a', fontSize: '13px', textDecoration: 'none', fontWeight: 600 }}>Forgot password?</a>
        </div>

        <button onClick={handleLogin} disabled={loading} style={{ width: '100%', background: loading ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
    </div>
  )
}

export default Login