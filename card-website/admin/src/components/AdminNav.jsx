function AdminNav({ title }) {
  function handleLogout() {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  return (
    <div style={{ background: '#2d8019', color: 'white', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <a href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ width: '36px', height: '36px', background: '#43b02a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '11px', color: 'white' }}>
            CARD
          </div>
          <span style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>Admin Panel</span>
        </a>
        {title && (
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>/ {title}</span>
        )}
      </div>
      <button onClick={handleLogout} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.8)', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
        Logout
      </button>
    </div>
  )
}

export default AdminNav