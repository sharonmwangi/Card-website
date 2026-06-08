import { useEffect, useState } from 'react'
import AdminNav from '../components/AdminNav'
import axios from 'axios'

function Applications() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!localStorage.getItem('token')) { window.location.href = '/'; return }
    load()
  }, [])

  async function load() {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('http://localhost:5000/api/applications', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setApps(res.data)
    } catch { console.error('Failed to load') }
    setLoading(false)
  }

  async function updateStatus(id, status) {
    const token = localStorage.getItem('token')
    await axios.put(`http://localhost:5000/api/applications/${id}`, { status }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    load()
    setSelected(null)
  }

  const statusColors = {
    Pending: { bg: '#fff8e1', color: '#c9a028' },
    Accepted: { bg: '#eaf8e5', color: '#2d8019' },
    Rejected: { bg: '#fff0f0', color: '#cc0000' }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <AdminNav title="Applications" />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2d8019', marginBottom: '6px' }}>Applications</h1>
        <p style={{ color: '#777', marginBottom: '28px', fontSize: '14px' }}>{apps.length} total received</p>

        {loading ? (
          <p style={{ color: '#777' }}>Loading...</p>
        ) : apps.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px', color: '#999' }}>
            <p style={{ fontSize: '32px', marginBottom: '12px' }}>📋</p>
            <p>No applications yet.</p>
          </div>
        ) : apps.map(app => (
          <div key={app._id} onClick={() => setSelected(app)}
            style={{ background: 'white', borderRadius: '12px', padding: '20px 24px', border: '1px solid #e8f5e2', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}
          >
            <div>
              <p style={{ margin: '0 0 4px', fontWeight: 700, color: '#2d8019' }}>{app.fullName}</p>
              <p style={{ margin: '0 0 4px', color: '#777', fontSize: '13px' }}>{app.email} · {app.phone}</p>
              <p style={{ margin: 0, color: '#555', fontSize: '13px' }}>{app.role} · {app.availability}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ background: statusColors[app.status]?.bg, color: statusColors[app.status]?.color, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
                {app.status}
              </span>
              <span style={{ color: '#bbb', fontSize: '12px' }}>{new Date(app.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}
          onClick={() => setSelected(null)}
        >
          <div style={{ background: 'white', borderRadius: '16px', padding: '36px', maxWidth: '580px', width: '100%', maxHeight: '85vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ color: '#2d8019', fontWeight: 800, fontSize: '1.3rem', margin: 0 }}>{selected.fullName}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#999' }}>✕</button>
            </div>
            {[
              ['Email', selected.email],
              ['Phone', selected.phone],
              ['Nationality', selected.nationality],
              ['Role', selected.role],
              ['Availability', selected.availability],
              ['Experience', selected.experience],
              ['Motivation', selected.motivation],
            ].map(([label, value]) => (
              <div key={label} style={{ marginBottom: '16px' }}>
                <p style={{ margin: '0 0 4px', fontSize: '11px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</p>
                <p style={{ margin: 0, fontSize: '14px', color: '#333', lineHeight: 1.7 }}>{value}</p>
              </div>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '28px' }}>
              <button onClick={() => updateStatus(selected._id, 'Accepted')} style={{ flex: 1, background: '#43b02a', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>✓ Accept</button>
              <button onClick={() => updateStatus(selected._id, 'Rejected')} style={{ flex: 1, background: '#ff4444', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>✕ Reject</button>
              <button onClick={() => updateStatus(selected._id, 'Pending')} style={{ flex: 1, background: '#f5f5f5', color: '#555', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>↩ Pending</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Applications