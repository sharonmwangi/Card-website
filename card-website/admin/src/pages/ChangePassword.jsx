import { useState } from 'react'
import AdminNav from '../components/AdminNav'
import axios from 'axios'

function ChangePassword() {
  const [current, setCurrent] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleChange() {
    setError(''); setSuccess('')
    if (newPass !== confirm) { setError('New passwords do not match'); return }
    if (newPass.length < 6) { setError('Minimum 6 characters'); return }
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      await axios.put('http://localhost:5000/api/auth/change-password',
        { currentPassword: current, newPassword: newPass },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setSuccess('Password changed successfully!')
      setCurrent(''); setNewPass(''); setConfirm('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <AdminNav title="Change Password" />
      <div style={{ maxWidth: '480px', margin: '60px auto', padding: '0 2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2d8019', marginBottom: '6px' }}>Change Password</h1>
        <p style={{ color: '#777', marginBottom: '28px', fontSize: '14px' }}>Choose a strong password you will remember.</p>
        <div style={{ background: 'white', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
          {error && <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}
          {success && <div style={{ background: '#eaf8e5', border: '1px solid #5cc73c', color: '#2d8019', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>✓ {success}</div>}

          {[
            ['Current Password', current, setCurrent],
            ['New Password', newPass, setNewPass],
            ['Confirm New Password', confirm, setConfirm]
          ].map(([label, val, setter]) => (
            <div key={label} style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>{label}</label>
              <input type="password" value={val} onChange={e => setter(e.target.value)} placeholder={label} style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>
          ))}

          <button onClick={handleChange} disabled={loading} style={{ width: '100%', background: loading ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', marginTop: '8px' }}>
            {loading ? 'Saving...' : 'Change Password'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChangePassword