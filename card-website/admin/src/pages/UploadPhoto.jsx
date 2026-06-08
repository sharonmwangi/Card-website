import { useState, useEffect } from 'react'
import AdminNav from '../components/AdminNav'
import axios from 'axios'

function UploadPhoto() {
  const [photos, setPhotos] = useState([])
  const [title, setTitle] = useState('')
  const [county, setCounty] = useState('')
  const [year, setYear] = useState('')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!localStorage.getItem('token')) { window.location.href = '/'; return }
    load()
  }, [])

  async function load() {
    try {
      const res = await axios.get('http://localhost:5000/api/gallery')
      setPhotos(res.data)
    } catch { console.error('Failed') }
  }

  async function handleUpload() {
    if (!file || !title) { setError('Title and photo are required.'); return }
    setUploading(true)
    setError('')
    setSuccess('')
    const formData = new FormData()
    formData.append('image', file)
    formData.append('title', title)
    formData.append('county', county)
    formData.append('year', year)
    try {
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:5000/api/gallery', formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      })
      setSuccess('Photo uploaded successfully!')
      setTitle(''); setCounty(''); setYear(''); setFile(null)
      load()
    } catch (err) {
      const message = err.response?.data?.message || 'Upload failed. Make sure Cloudinary is configured in .env'
      setError(message)
    }
    setUploading(false)
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this photo?')) return
    const token = localStorage.getItem('token')
    await axios.delete(`http://localhost:5000/api/gallery/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    load()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fdf6' }}>
      <AdminNav title="Upload Photos" />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2d8019', marginBottom: '6px' }}>Gallery Photos</h1>
        <p style={{ color: '#777', marginBottom: '32px', fontSize: '14px' }}>Upload photos from field visits and events</p>

        <div style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #e8f5e2', marginBottom: '32px' }}>
          <h3 style={{ color: '#2d8019', fontWeight: 700, marginBottom: '20px' }}>Upload New Photo</h3>

          {error && <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', color: '#cc0000', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}
          {success && <div style={{ background: '#eaf8e5', border: '1px solid #5cc73c', color: '#2d8019', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>{success}</div>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Photo Title *</label>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Elder Outreach Nakuru" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>County</label>
              <input value={county} onChange={e => setCounty(e.target.value)} placeholder="e.g. Nakuru" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Year</label>
              <input value={year} onChange={e => setYear(e.target.value)} placeholder="e.g. 2025" style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' }}>Select Photo *</label>
            <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', background: '#f8f8f8' }} />
          </div>

          <button onClick={handleUpload} disabled={uploading} style={{ background: uploading ? '#aaa' : '#43b02a', color: 'white', border: 'none', padding: '12px 28px', borderRadius: '8px', fontWeight: 700, cursor: uploading ? 'not-allowed' : 'pointer', fontSize: '14px' }}>
            {uploading ? 'Uploading...' : 'Upload Photo'}
          </button>
        </div>

        <h3 style={{ color: '#2d8019', fontWeight: 700, marginBottom: '16px' }}>Uploaded Photos ({photos.length})</h3>
        {photos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px', background: 'white', borderRadius: '12px', color: '#999', border: '2px dashed #5cc73c' }}>
            No photos yet.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
            {photos.map(p => (
              <div key={p._id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e8f5e2' }}>
                <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                <div style={{ padding: '12px' }}>
                  <p style={{ margin: '0 0 4px', fontWeight: 600, color: '#2d8019', fontSize: '14px' }}>{p.title}</p>
                  <p style={{ margin: '0 0 10px', color: '#999', fontSize: '12px' }}>{p.county} {p.year}</p>
                  <button onClick={() => handleDelete(p._id)} style={{ background: '#fff0f0', color: '#cc0000', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadPhoto