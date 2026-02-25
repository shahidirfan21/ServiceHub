import React from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useServices } from '../context/ServicesContext.jsx'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const { user } = useAuth()
   const { services } = useServices()
  const myServices = services.filter(s => String(s.providerId) === String(user?.id))

  return (
    <div className="grid cols-1" style={{gap:16}}>
      <div className="card">
        <h2 style={{marginTop:0}}>Hi, {user?.name} 👋</h2>
        <p className="muted">Role: <strong>{user?.role}</strong></p>
      </div>

      {user?.role === 'provider' ? (
        <div className="card">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h3 style={{marginTop:0}}>Your services</h3>
           <Link to="/provider/list" className="btn">+ List a Service</Link>
           </div>
          {myServices.length === 0 ? (
            <p className="muted">You have not listed any services yet.</p>
          ) : (
            <ul>
              {myServices.map(s => (
                <li key={s.id} style={{marginBottom:8}}>
                  <strong>{s.title}</strong> — ₹{s.price.toLocaleString('en-IN')} (⭐ {s.rating})
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="card">
          <h3 style={{marginTop:0}}>Recent activity</h3>
          <p className="muted">Browse services and contact providers.</p>
        </div>
      )}
    </div>
  )
}
