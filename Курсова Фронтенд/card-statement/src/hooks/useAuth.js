import { useState } from 'react'
import { login, register } from '../api/auth'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [authed, setAuthed] = useState(!!localStorage.getItem('jwt_token'))

  const handleLogin = async (username, password) => {
    const data = await login(username, password)
    localStorage.setItem('jwt_token', data.token)
    setUser(data)
    setAuthed(true)
    return data
  }

  const handleRegister = async (username, email, password) => {
    const data = await register(username, email, password)
    localStorage.setItem('jwt_token', data.token)
    setUser(data)
    setAuthed(true)
    return data
  }

  const handleLogout = () => {
    localStorage.removeItem('jwt_token')
    setUser(null)
    setAuthed(false)
  }

  return { user, authed, handleLogin, handleRegister, handleLogout }
}