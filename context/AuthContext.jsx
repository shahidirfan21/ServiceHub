import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import usersDB from '../data/users.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const raw = localStorage.getItem('sh_user')
    if (raw) setUser(JSON.parse(raw))
  }, [])

  const login = (email, password, roleRequired) => {
    const found = usersDB.find(u => u.email === email && u.password === password && (!roleRequired || u.role === roleRequired))
    if (!found) throw new Error('Invalid credentials or role')
    const payload = { id: found.id, name: found.name, email: found.email, role: found.role }
    setUser(payload)
    localStorage.setItem('sh_user', JSON.stringify(payload))
    navigate('/dashboard')
  }

  const register = ({ name, email, password, role = 'client' }) => {
  // Generate an ID with prefix for each role
  const prefix = role === 'provider' ? 'p' : 'c'
  const payload = { 
    id: `${prefix}_${Date.now()}`, 
    name, 
    email, 
    role 
  }

  setUser(payload)
  localStorage.setItem('sh_user', JSON.stringify(payload))
  navigate('/dashboard')
}

  const logout = () => {
    setUser(null)
    localStorage.removeItem('sh_user')
    navigate('/login-client')
  }

  const value = useMemo(() => ({ user, login, logout, register }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(){
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
