import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterProvider(){
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [headline, setHeadline] = useState('')
  const [skills, setSkills] = useState('') // comma-separated

  const submit = (e) => {
    e.preventDefault()
    register({
      name: name.trim(),
      email: email.trim(),
      password,
      role: 'provider',
      headline,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean)
    })
  }

  return (
    <div className="grid cols-1" style={{maxWidth:520, margin:'0 auto'}}>
      <form onSubmit={submit} className="card" style={{display:'grid', gap:12}}>
        <h2>Register as Service Provider</h2>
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
        <div>
          <label className="muted">Headline (e.g., Electrician, Carpenter)</label>
          <input className="input" value={headline} onChange={e=>setHeadline(e.target.value)} />
        </div>
        <div>
          <label className="muted">Skills (comma-separated)</label>
          <input className="input" value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Wiring, Woodwork, Plumbing" />
        </div>
        <button className="btn" type="submit">Register as Provider</button>
      </form>
    </div>
  )
}
