import React from 'react'
import { Link } from 'react-router-dom'
import RatingStars from './RatingStars.jsx'
import Tag from './Tag.jsx'

export default function ServiceCard({ service }){
  return (
    <div className="card card-hover" style={{display:'grid', gap:12}}>
      <img
        src={service.cover}
        alt={service.title}
        style={{width:'100%', height:180, objectFit:'cover', borderRadius:12}}
        loading="lazy"
      />
      <div style={{display:'grid', gap:4}}>
        <h3 style={{margin:0}}>{service.title}</h3>
        <div className="muted" style={{fontSize:14}}>by <Link to={`/providers/${service.providerId}`}>{service.providerName}</Link></div>
        <RatingStars value={service.rating} />
      </div>
      <p className="muted" style={{marginTop:4}}>{service.description}</p>
      <div style={{display:'flex', flexWrap:'wrap'}}>
        {service.tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:8}}>
        <div><span className="muted">Starts at</span> <strong>₹{service.price.toLocaleString('en-IN')}</strong></div>
        <Link to={`/providers/${service.providerId}`} className="btn secondary">View profile</Link>
      </div>
    </div>
  )
}
