import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import seedServices from '../data/services.js'

const ServicesContext = createContext(null)
const LS_KEY = 'sh_services'

export function ServicesProvider({ children }) {
  const [services, setServices] = useState(() => {
    const cached = localStorage.getItem(LS_KEY)
    if (cached) {
      try { return JSON.parse(cached) } catch {}
    }
    return seedServices
  })

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(services))
  }, [services])

  const addService = (svc) => {
    const id = svc.id || `s_${Date.now()}`
    const record = { ...svc, id }
    setServices(prev => [record, ...prev])
    return id
  }

  const value = useMemo(() => ({ services, addService, setServices }), [services])
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>
}

export function useServices(){
  const ctx = useContext(ServicesContext)
  if (!ctx) throw new Error('useServices must be used within ServicesProvider')
  return ctx
}
