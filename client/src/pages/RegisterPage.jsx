import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', { email, password })
      setMsg('Registered! Redirecting to login...')
      setTimeout(() => navigate('/login'), 1000)
    } catch (err) { setMsg(err.response?.data?.error || 'Failed') }
  }

  return (
    <div style={{ maxWidth: 360, margin: '60px auto' }}>
      <h3>Register Admin</h3>
      {msg && <div>{msg}</div>}
      <form onSubmit={submit} style={{ display:'grid', gap:8 }}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Register</button>
      </form>
      <p style={{ marginTop: 8 }}>Have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}
