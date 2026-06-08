import { useEffect, useState } from 'react'
import AdminNav from '../components/AdminNav'
import axios from 'axios'

function ManagePillars() {
  const [pillars, setPillars] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ number: '', title: '', summary: '', content: '', image: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!localStorage.getItem('token')) { window.location.href = '/'; return }
    load()
  }, [])

  async function load() {
    try {
      const res = await axios.get('http://localhost:5000/api/pillars')
      setPillars(res.data)
    } catch { console.error('Failed') }
    setLoading(false)
  }

  function openNew() {
    setEditing(null)
    setForm({ number: '', title: '', summary: '', content: '', image: '' })
    setShowForm(true)
    setError('')
  }

  function openEdit(p) {
    setEditing(p._id)
    setForm({ number: p.number, title: p.title, summary: p.summary, content: p.content, image: p.image || '' })
    setShowForm(true)
    setError('')
  }

  async function handleSave() {
    if (!form.number || !form.title || !form.summary || !form.content) {
      setError('Please fill in all fields.')
      return
    }
    setSaving(true)
    const token = localStorage.getItem('token')
    try {
      if (editing) {
        await axios.put(`http://localhost:5000/api/pillars/${editing}`, form, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('http://localhost:5000/api/pillars', form, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setShowForm(false)
      load()
    } catch { setError('Save failed. Please try again.') }
    setSaving(false)
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this pillar?')) return
    const token = localStorage.getItem('token')
    await axios.delete(`http://localhost:5000/api/pillars/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    load()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <AdminNav title="Manage Pillars" />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2d8019', marginBottom: '4px' }}>Strategic Pillars</h1>
            <p style={{ color: '#777', fontSize: '14px' }}>Add or edit pillar content shown on the public website</p>
          </div>
          <button onClick={openNew} style={{ background: '#43b02a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '14px' }}>
            + Add Pillar
          </button>
        </div>

        {loading ? (
          <p style={{ color: '#777' }}>Loading...</p>
        ) : pillars.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px', color: '#999', border: '2px dashed #5cc73c' }}>
            <p style={{ fontSize: '32px', marginBottom: '12px' }}>📝</p>
            <p>No pillars yet. Click Add Pillar to create the first one.</p>
          </div>
        ) : pillars.map(p => (
          <div key={p._id} style={{ background: 'white', borderRadius: '12px', padding: '20px 24px', border: '1px solid #e8f5e2', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#c9a028', marginRight: '8px' }}>PILLAR {p.number}</span>
              <span style={{ fontWeight: 700, color: '#2d8019', fontSize: '15px' }}>{p.title}</span>
              <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#777', maxWidth: '540px' }}>{p.summary}</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <button onClick={() => openEdit(p)} style={{ background: '#eaf8e5', color: '#2d8019', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>Edit</button>
              <button onClick={() => handleDelete(p._id)} style={{ background: '#fff0f0', color: '#cc0000', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}
          onClick={() => setShowForm(false)}
        >
          <div style={{ background: 'white', borderRadius: '16px', padding: '36px', maxWidth: '620px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ color: '#2d8019', fontWeight: 800, fontSize: '1.2rem', margin: 0 }}>
                {editing ? 'Edit Pillar' : 'Add New Pillar'}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#999' }}>✕</button>
            </div>

            {error && (
              <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '14px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Number *</label>
                <input value={form.number} onChange={e => setForm({ ...form, number: e.target.value })} placeholder="e.g. 01" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Title *</label>
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Pillar title" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>
                Summary * <span style={{ fontWeight: 400, color: '#999' }}>(shown on homepage card)</span>
              </label>
              <input value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} placeholder="One sentence summary" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>
                Full Content * <span style={{ fontWeight: 400, color: '#999' }}>(shown when user clicks the pillar)</span>
              </label>
              <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Write the full detailed content here..." rows={8} style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>
                Thumbnail Image URL <span style={{ fontWeight: 400, color: '#999' }}>(optional — paste a Cloudinary or image URL)</span>
              </label>
              <input
                value={form.image}
                onChange={e => setForm({ ...form, image: e.target.value })}
                placeholder="https://..."
                style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <button onClick={handleSave} disabled={saving} style={{ width: '100%', background: saving ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Pillar'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManagePillars