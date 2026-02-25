import React, { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import users from '../data/users.js'
import { useServices } from '../context/ServicesContext.jsx'
import RatingStars from '../components/RatingStars.jsx'
import Tag from '../components/Tag.jsx'

export default function ProviderProfile(){
  const { id } = useParams()
  const provider = users.find(u => u.id === id && u.role === 'provider')
   const { services } = useServices()
  const list = useMemo(() => services.filter(s => String(s.providerId) === String(id)), [services, id])

  if (!provider) {
    return <div className="card">Provider not found. <Link to="/services">Go back</Link></div>
  }

  return (
    <div className="grid cols-1" style={{gap:16}}>
      <div className="card" style={{display:'grid', gap:8}}>
        <div style={{display:'flex', gap:16, alignItems:'center'}}>
          <div style={{width:72, height:72, borderRadius:999, background:'#0b1228', border:'1px solid var(--border)', display:'grid', placeItems:'center', fontWeight:800}}>
            {provider.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
          </div>
          <div>
            <h2 style={{margin:0}}>{provider.name}</h2>
            <div className="muted" style={{marginTop:4}}>{provider.headline}</div>
            <div style={{marginTop:6}}>
              <RatingStars value={provider.rating} />
              <span className="muted" style={{marginLeft:8}}>({provider.totalReviews} reviews)</span>
            </div>
          </div>
        </div>
        <p className="muted" style={{marginTop:8}}>{provider.bio}</p>
        <div style={{display:'flex', flexWrap:'wrap'}}>
          {provider.skills?.map(s => <Tag key={s}>{s}</Tag>)}
        </div>
      </div>

      <div className="card">
        <h3 style={{marginTop:0}}>Services by {provider.name.split(' ')[0]}</h3>
        {list.length === 0 ? (
          <p className="muted">No services listed yet.</p>
        ) : (
          <div className="grid cols-2">
            {list.map(s => (
              <div key={s.id} className="card" style={{background:'transparent'}}>
                <h4 style={{marginTop:0}}>{s.title}</h4>
                <p className="muted">{s.description}</p>
                <div style={{display:'flex', flexWrap:'wrap', marginBottom:8}}>
                  {s.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                  <div><RatingStars value={s.rating} /> <span className="muted">({s.reviews})</span></div>
                  <div><strong>₹{s.price.toLocaleString('en-IN')}</strong></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="card">
        <h3 style={{marginTop:0}}>Contact</h3>
        <p className="muted">For demo purposes, contact is mocked. In production, connect a form or chat and send to your backend.</p>
        <button className="btn">Send Message</button>
      </div>
    </div>
  )
}
