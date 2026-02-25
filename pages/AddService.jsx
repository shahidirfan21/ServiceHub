import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useServices } from '../context/ServicesContext.jsx'

export default function AddService(){
  const { user } = useAuth()
  const { addService } = useServices()
  const navigate = useNavigate()

  if (!user) return <div className="card">Please log in to list a service.</div>
  if (user.role !== 'provider') return <div className="card">Only providers can list services.</div>

  const [title, setTitle] = useState('Build a Modern Website')
  const [description, setDescription] = useState('Responsive SPA with authentication and API integration.')
  const [tags, setTags] = useState('React, SPA, Auth')
  const [price, setPrice] = useState(5000)
  const [rating, setRating] = useState(4.8)
  const [reviews, setReviews] = useState(0)
  const [cover, setCover] = useState('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!title.trim()) return setError('Title is required')
    if (!description.trim()) return setError('Description is required')

    const newSvc = {
      providerId: user.id,
      providerName: user.name,
      title: title.trim(),
      description: description.trim(),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      price: Number(price) || 0,
      rating: Number(rating) || 0,
      reviews: Number(reviews) || 0,
      cover: cover.trim() || undefined
    }
    const id = addService(newSvc)
    navigate(`/providers/${user.id}#${id}`)
  }

  return (
    <div className="grid cols-1" style={{maxWidth:700, margin:'0 auto', gap:16}}>
      <div className="card">
        <h2 style={{marginTop:0}}>List a New Service</h2>
        {error && <div className="badge" style={{background:'#3b0b0b', borderColor:'#7f1d1d', color:'#fecaca'}}>{error}</div>}
        <form onSubmit={submit} style={{display:'grid', gap:12}}>
          <div>
            <label className="muted">Title</label>
            <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
          </div>
          <div>
            <label className="muted">Description</label>
            <textarea className="textarea" rows={3} value={description} onChange={e=>setDescription(e.target.value)} />
          </div>
          <div>
            <label className="muted">Tags (comma-separated)</label>
            <input className="input" value={tags} onChange={e=>setTags(e.target.value)} />
          </div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12}}>
            <div>
              <label className="muted">Price (₹)</label>
              <input className="input" type="number" value={price} onChange={e=>setPrice(e.target.value)} />
            </div>
            <div>
              <label className="muted">Rating (0–5)</label>
              <input className="input" type="number" step="0.1" value={rating} onChange={e=>setRating(e.target.value)} />
            </div>
            <div>
              <label className="muted">Reviews</label>
              <input className="input" type="number" value={reviews} onChange={e=>setReviews(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="muted">Cover Image URL</label>
            <input className="input" value={cover} onChange={e=>setCover(e.target.value)} />
          </div>
          <button className="btn" type="submit">Publish Service</button>
        </form>
      </div>
    </div>
  )
}
