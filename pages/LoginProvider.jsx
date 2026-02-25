import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginProvider(){
  const { login } = useAuth()
  const [email, setEmail] = useState('aarav@servicehub.com')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setError('')
    try {
      login(email.trim(), password, 'provider')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="grid cols-1" style={{maxWidth:480, margin:'0 auto'}}>
      <form onSubmit={submit} className="card" style={{display:'grid', gap:12}}>
        <h2>Provider Login</h2>
        {error && <div className="badge" style={{background:'#3b0b0b', borderColor:'#7f1d1d', color:'#fecaca'}}>{error}</div>}
        <div>
          <label className="muted">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="muted">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn" type="submit">Login as Provider</button>
      </form>
      <p className="muted" style={{textAlign:'center', marginTop:8}}>
        Looking to work? <a href="/register-provider">Register as Provider</a>
      </p>
    </div>
  )
}
