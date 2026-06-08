import { useState } from 'react'
import logoImage from '../assets/logo.png'

function Apply() {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', nationality: '',
    role: '', availability: '', experience: '', motivation: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit() {
    const empty = Object.values(form).find(v => v.trim() === '')
    if (empty !== undefined) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) setSubmitted(true)
      else setError('Something went wrong. Please try again.')
    } catch {
      setError('Cannot connect to server. Please try again later.')
    }
    setLoading(false)
  }

  if (submitted) return (
    <div style={{ minHeight: '100vh', background: '#eaf8e5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '48px', maxWidth: '480px', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
        <h2 style={{ color: '#2d8019', fontWeight: 800, fontSize: '1.5rem', marginBottom: '12px' }}>Application Submitted!</h2>
        <p style={{ color: '#555', fontSize: '15px', lineHeight: 1.7, marginBottom: '28px' }}>
          Thank you <strong>{form.fullName}</strong>. We have received your application and will be in touch within 5-7 working days.
        </p>
        <a href="/" style={{ background: '#43b02a', color: 'white', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>Back to Home</a>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <div style={{ background: '#2d8019', padding: '16px 2rem', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <a href="/"><img src={logoImage} alt="CARD" style={{ width: '40px', height: '40px', objectFit: 'contain' }} /></a>
        <div>
          <p style={{ margin: 0, color: 'white', fontWeight: 700, fontSize: '15px' }}>CARD Kenya</p>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Volunteer & Internship Application</p>
        </div>
      </div>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '10px' }}>Apply to Volunteer or Intern</h1>
        <p style={{ color: '#666', fontSize: '15px', lineHeight: 1.7, marginBottom: '36px' }}>Join CARD Kenya in championing the dignity and rights of older persons.</p>
        <div style={{ background: 'white', borderRadius: '16px', padding: '36px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
          {error && <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>{error}</div>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
              { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
              { name: 'phone', label: 'Phone Number', type: 'text', placeholder: '+254 ...' },
              { name: 'nationality', label: 'Nationality', type: 'text', placeholder: 'e.g. Kenyan' },
            ].map((f) => (
              <div key={f.name}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>{f.label} *</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder} style={{ width: '100%', padding: '11px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Area of Interest *</label>
              <select name="role" value={form.role} onChange={handleChange} style={{ width: '100%', padding: '11px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: form.role ? '#333' : '#999' }}>
                <option value="">Select a role...</option>
                <option>Human Rights & Empowerment</option>
                <option>Child Advocacy</option>
                <option>Rural & Micro-Enterprise</option>
                <option>Programme Development & Fundraising</option>
                <option>Research & Policy</option>
                <option>Communications & Media</option>
                <option>Health & Wellbeing</option>
                <option>Food Security & Agriculture</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Availability *</label>
              <select name="availability" value={form.availability} onChange={handleChange} style={{ width: '100%', padding: '11px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: form.availability ? '#333' : '#999' }}>
                <option value="">Select duration...</option>
                <option>3 months</option>
                <option>6 months</option>
                <option>12 months</option>
                <option>Flexible</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Relevant Experience *</label>
            <textarea name="experience" value={form.experience} onChange={handleChange} placeholder="Describe your background and relevant experience..." rows={3} style={{ width: '100%', padding: '11px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>
          <div style={{ marginTop: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Motivation *</label>
            <textarea name="motivation" value={form.motivation} onChange={handleChange} placeholder="Why do you want to volunteer with CARD Kenya?" rows={4} style={{ width: '100%', padding: '11px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>
          <button onClick={handleSubmit} disabled={loading} style={{ marginTop: '24px', width: '100%', background: loading ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Apply