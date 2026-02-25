import React from 'react'

export default function RatingStars({ value=0, size=16 }){
  const full = Math.floor(value)
  const half = value - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const star = (filled) => (
    <span style={{fontSize: size, marginRight: 2}}>{filled ? '★' : '☆'}</span>
  )
  return (
    <span aria-label={`Rating ${value} out of 5`}>
      {Array.from({length: full}).map((_,i) => <span key={'f'+i} style={{color:'#fbbf24'}}>{star(true)}</span>)}
      {half && <span style={{color:'#fbbf24'}} title="half">☆</span>}
      {Array.from({length: empty}).map((_,i) => <span key={'e'+i} style={{color:'#64748b'}}>{star(false)}</span>)}
      <span className="muted" style={{marginLeft:6, fontSize:12}}>{value.toFixed(1)}</span>
    </span>
  )
}
