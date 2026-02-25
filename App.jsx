import React from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
  return (
    <>
      <div className="nav">
        <div className="container nav-inner">
          <Navbar />
        </div>
      </div>
      <div className="container" style={{paddingTop: 16, paddingBottom: 40}}>
        <AppRoutes />
      </div>
      <Footer />
    </>
  )
}
