import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar(){
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="logo">
        <Link to="/">ServiceHub</Link>
      </div>
      <div className="nav-links" style={{display:'flex', alignItems:'center', gap:12, position:'relative'}}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        {user?.role === 'provider' && <NavLink to="/provider/list">List Service</NavLink>}

        {!user && (
          <div style={{position:'relative'}}>
            <button className="btn secondary" onClick={() => setOpen(v=>!v)}>Login</button>
            {open && (
              <div className="card" style={{position:'absolute', right:0, top:'110%', width:220}}>
                <div style={{display:'grid', gap:8}}>
                  <Link to="/login-client" onClick={()=>setOpen(false)}>Login as Client</Link>
                  <Link to="/login-provider" onClick={()=>setOpen(false)}>Login as Provider</Link>
                  <div style={{height:1, background:'var(--border)', margin:'6px 0'}} />
                  <Link to="/register-client" onClick={()=>setOpen(false)}>Register Client</Link>
                  <Link to="/register-provider" onClick={()=>setOpen(false)}>Register Provider</Link>
                </div>
              </div>
            )}
          </div>
        )}

        {user && (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <button className="btn secondary" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </>
  )
}
