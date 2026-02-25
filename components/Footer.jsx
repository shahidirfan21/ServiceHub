import React from 'react'

export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid var(--border)', marginTop: 40}}>
      <div className="container" style={{padding:'18px 16px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div className="muted">© {new Date().getFullYear()} ServiceHub</div>
        <div className="muted">Made with ❤️ React</div>
      </div>
    </footer>
  )
}
