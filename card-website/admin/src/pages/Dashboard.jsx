import { useEffect } from 'react'
import AdminNav from '../components/AdminNav'

function Dashboard() {
  useEffect(() => {
    if (!localStorage.getItem('token')) window.location.href = '/'
  }, [])

  const cards = [
    { emoji: '📋', title: 'Applications', desc: 'Review volunteer and intern applications', href: '/applications', bg: '#eaf8e5' },
    { emoji: '📸', title: 'Upload Photos', desc: 'Add field visit and event photos to the gallery', href: '/upload-photo', bg: '#eaf8e5' },
    { emoji: '📝', title: 'Manage Pillars', desc: 'Add or edit strategic pillar content', href: '/manage-pillars', bg: '#eaf8e5' },
    { emoji: '🔑', title: 'Change Password', desc: 'Update your admin login password', href: '/change-password', bg: '#fff8e1' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <AdminNav />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2d8019', marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ color: '#777', marginBottom: '36px' }}>Welcome back. What would you like to manage?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {cards.map((c) => (
            <a key={c.href} href={c.href}
              style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e8f5e2', textDecoration: 'none', display: 'block', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ width: '52px', height: '52px', background: c.bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', marginBottom: '14px' }}>
                {c.emoji}
              </div>
              <h3 style={{ fontWeight: 700, color: '#2d8019', fontSize: '16px', marginBottom: '6px' }}>{c.title}</h3>
              <p style={{ color: '#777', fontSize: '13px', lineHeight: 1.5, margin: 0 }}>{c.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard