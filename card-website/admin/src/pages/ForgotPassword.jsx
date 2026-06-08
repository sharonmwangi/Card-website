import { useState } from 'react'
import axios from 'axios'

function ForgotPassword() {
  const [stage, setStage] = useState(1)
  const [username, setUsername] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function getQuestion() {
    setError(''); setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password/question', { username })
      setQuestion(res.data.question)
      setStage(2)
    } catch (err) { setError(err.response?.data?.message || 'Username not found') }
    setLoading(false)
  }

  async function verifyAnswer() {
    setError(''); setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/auth/forgot-password/verify', { username, answer })
      setResetToken(res.data.resetToken)
      setStage(3)
    } catch (err) { setError(err.response?.data?.message || 'Incorrect answer') }
    setLoading(false)
  }

  async function resetPassword() {
    setError('')
    if (newPass !== confirmPass) { setError('Passwords do not match'); return }
    if (newPass.length < 6) { setError('Minimum 6 characters'); return }
    setLoading(true)
    try {
      await axios.post('http://localhost:5000/api/auth/forgot-password/reset', { resetToken, newPassword: newPass })
      window.location.href = '/'
    } catch (err) { setError(err.response?.data?.message || 'Something went wrong') }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#eaf8e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '48px', width: '100%', maxWidth: '420px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: '60px', height: '60px', background: '#eaf8e5', border: '2px solid #43b02a', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontWeight: 900, color: '#2d8019', fontSize: '14px' }}>CARD</div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#2d8019', marginBottom: '12px' }}>
            {stage === 1 ? 'Forgot Password' : stage === 2 ? 'Security Question' : 'Set New Password'}
          </h1>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{ width: '10px', height: '10px', borderRadius: '50%', background: s <= stage ? '#43b02a' : '#ddd' }} />
            ))}
          </div>
        </div>

        {error && (
          <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>
        )}

        {stage === 1 && (
          <>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '20px' }} />
            <button onClick={getQuestion} disabled={loading || !username} style={{ width: '100%', background: (!username || loading) ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: (!username || loading) ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Checking...' : 'Continue'}
            </button>
          </>
        )}

        {stage === 2 && (
          <>
            <div style={{ background: '#eaf8e5', borderRadius: '10px', padding: '14px 16px', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 4px', fontSize: '11px', fontWeight: 700, color: '#43b02a', textTransform: 'uppercase' }}>Security Question</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#2d8019', fontWeight: 600 }}>{question}</p>
            </div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Your Answer</label>
            <input value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer" style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '8px' }} />
            <p style={{ fontSize: '12px', color: '#999', marginBottom: '20px' }}>Not case sensitive</p>
            <button onClick={verifyAnswer} disabled={loading || !answer} style={{ width: '100%', background: (!answer || loading) ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: (!answer || loading) ? 'not-allowed' : 'pointer', marginBottom: '10px' }}>
              {loading ? 'Verifying...' : 'Verify Answer'}
            </button>
            <button onClick={() => { setStage(1); setError('') }} style={{ width: '100%', background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '14px' }}>← Back</button>
          </>
        )}

        {stage === 3 && (
          <>
            {[['New Password', newPass, setNewPass], ['Confirm New Password', confirmPass, setConfirmPass]].map(([label, val, setter]) => (
              <div key={label} style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>{label}</label>
                <input type="password" value={val} onChange={e => setter(e.target.value)} placeholder={label} style={{ width: '100%', padding: '12px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <button onClick={resetPassword} disabled={loading || !newPass || !confirmPass} style={{ width: '100%', background: (!newPass || !confirmPass || loading) ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: (!newPass || !confirmPass || loading) ? 'not-allowed' : 'pointer', marginTop: '8px' }}>
              {loading ? 'Saving...' : 'Set New Password'}
            </button>
          </>
        )}

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <a href="/" style={{ color: '#999', fontSize: '13px', textDecoration: 'none' }}>← Back to Login</a>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword