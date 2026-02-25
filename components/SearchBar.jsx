import React, { useState } from 'react'

export default function SearchBar({ onFilter }){
  const [q, setQ] = useState('')
  const [minRating, setMinRating] = useState('0')

  const submit = (e) => {
    e.preventDefault()
    onFilter({ q, minRating: Number(minRating) })
  }

  return (
    <form onSubmit={submit} className="card" style={{display:'grid', gap:12}}>
      <div style={{display:'grid', gap:12, gridTemplateColumns:'2fr 1fr auto'}}>
        <input className="input" placeholder="Search service title, provider, tag…" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="select" value={minRating} onChange={e=>setMinRating(e.target.value)}>
          <option value="0">Any rating</option>
          <option value="3">3.0+</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
        </select>
        <button className="btn" type="submit">Filter</button>
      </div>
    </form>
  )
}
