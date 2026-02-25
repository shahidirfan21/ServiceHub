import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterClient(){
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e) => {
    e.preventDefault()
    register({ name: name.trim(), email: email.trim(), password, role: 'client' })
  }

  return (
    <div className="grid cols-1" style={{maxWidth:520, margin:'0 auto'}}>
      <form onSubmit={submit} className="card" style={{display:'grid', gap:12}}>
        <h2>Create Client Account</h2>
        <div>
          <label className="muted">Full Name</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className="muted">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="muted">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn" type="submit">Register as Client</button>
      </form>
    </div>
  )
}
