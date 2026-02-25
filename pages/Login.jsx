import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login(){
  const { login } = useAuth()
  const [email, setEmail] = useState('shreya@client.com')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')
  const location = useLocation()
  const from = location.state?.from?.pathname

  const submit = (e) => {
    e.preventDefault()
    setError('')
    try {
      login(email.trim(), password)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="grid cols-1" style={{maxWidth:480, margin:'0 auto'}}>
      <form onSubmit={submit} className="card" style={{display:'grid', gap:12}}>
        <h2>Welcome back</h2>
        {from && <div className="badge">Please login to continue</div>}
        {error && <div className="badge" style={{background:'#3b0b0b', borderColor:'#7f1d1d', color:'#fecaca'}}>{error}</div>}
        <div>
          <label className="muted">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="muted">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn" type="submit">Login</button>
      </form>
      <p className="muted" style={{textAlign:'center'}}>Try provider accounts: <code>aarav@servicehub.com</code> / <code>neha@servicehub.com</code> / <code>rohit@servicehub.com</code> (pwd: <code>password</code>)</p>
    </div>
  )
}
