import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import { FaArrowLeft } from 'react-icons/fa6'

function PillarDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pillar, setPillar] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:5000/api/pillars/${id}`)
      .then(r => r.json())
      .then(data => setPillar(data))
      .catch(() => setPillar(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2d8019', fontSize: '16px' }}>
      Loading...
    </div>
  )

  if (!pillar) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
      <p style={{ color: '#777' }}>Pillar not found.</p>
      <button onClick={() => navigate('/')} style={{ background: '#43b02a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Go Home</button>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <div style={{ background: '#2d8019', padding: '16px 2rem', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <a href="/"><img src={logoImage} alt="CARD" style={{ width: '38px', height: '38px', objectFit: 'contain' }} /></a>
        <p style={{ margin: 0, color: 'white', fontWeight: 700 }}>CARD Kenya</p>
      </div>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 2rem' }}>
        <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#43b02a', fontWeight: 600, cursor: 'pointer', marginBottom: '32px', fontSize: '14px', padding: 0 }}>
          <FaArrowLeft /> Back to Home
        </button>
        <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          {pillar.image && <img src={pillar.image} alt={pillar.title} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />}
          <div style={{ padding: '40px' }}>
            <div style={{ display: 'inline-block', background: '#eaf8e5', color: '#43b02a', padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '16px' }}>
              Pillar {pillar.number}
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '16px', lineHeight: 1.3 }}>{pillar.title}</h1>
            <p style={{ color: '#555', fontSize: '16px', lineHeight: 1.9, whiteSpace: 'pre-line' }}>{pillar.content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PillarDetail