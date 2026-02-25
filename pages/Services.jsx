import React, { useMemo, useState } from 'react'
import { useServices } from '../context/ServicesContext.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

export default function Services(){
  const [filters, setFilters] = useState({ q: '', minRating: 0 })
  const { services: servicesData } = useServices()

  const filtered = useMemo(() => {
    const q = filters.q.toLowerCase().trim()
    return servicesData.filter(s => {
      const hay = (s.title + ' ' + s.description + ' ' + s.providerName + ' ' + s.tags.join(' ')).toLowerCase()
      const ratingOK = s.rating >= (filters.minRating ?? 0)
      return hay.includes(q) && ratingOK
    })
 }, [filters, servicesData])

  return (
    <div style={{display:'grid', gap:16}}>
      <h2 style={{marginTop:0}}>All Services</h2>
      <SearchBar onFilter={setFilters} />
      {filtered.length === 0 ? (
        <div className="card">No matches found.</div>
      ) : (
        <div className="grid cols-3">
          {filtered.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      )}
    </div>
  )
}
