import React from 'react'
import { Link } from 'react-router-dom'
import services from '../data/services.js'
import ServiceCard from '../components/ServiceCard.jsx'

export default function Home(){
  const top = [...services].sort((a,b)=> b.rating - a.rating).slice(0,3)
  return (
    <div style={{display:'grid', gap:24}}>
      <section className="card" style={{textAlign:'center', padding:'32px 20px'}}>
        <h1 style={{marginTop:0, marginBottom:8, fontSize:32}}>Find trusted service providers</h1>
        <p className="muted">Login, browse vetted providers, check ratings, and hire with confidence.</p>
        <div style={{display:'flex', gap:12, justifyContent:'center', marginTop:12}}>
          <Link to="/services" className="btn">Browse Services</Link>
          <Link to="/login" className="btn secondary">Login</Link>
        </div>
      </section>
      <section>
        <h2 style={{marginTop:0}}>Top rated this week</h2>
        <div className="grid cols-3">
          {top.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>
    </div>
  )
}
