import logoImage from '../assets/logo.png'

function Navbar() {
  return (
    <div>
      <div style={{ background: '#9a7a1a', color: 'white', textAlign: 'center', padding: '8px', fontSize: '13px', fontWeight: 500 }}>
        CARD is calling for volunteers for our 2026 outreach season.{' '}
        <a href="/apply" style={{ color: '#f0c84a', fontWeight: 700 }}>Apply now →</a>
      </div>
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'white', borderBottom: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src={logoImage} alt="CARD" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: '#2d8019', fontSize: '14px' }}>CARD Kenya</p>
              <p style={{ margin: 0, color: '#999', fontSize: '11px' }}>Celebrating Old Age</p>
            </div>
          </a>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <a href="#about" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: 500 }}>About</a>
            <a href="#pillars" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: 500 }}>Pillars</a>
            <a href="#governance" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: 500 }}>Governance</a>
            <a href="#gallery" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: 500 }}>Gallery</a>
            <a href="#contact" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: 500 }}>Contact</a>
            <a href="/apply" style={{ background: '#43b02a', color: 'white', padding: '9px 18px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
              Apply Now
            </a>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar