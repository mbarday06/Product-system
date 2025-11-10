import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Layout({ children }) {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const linkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    color: isActive ? '#0d6efd' : '#444', // Blue for active, dark gray otherwise
    fontWeight: isActive ? 'bold' : 'normal',
    borderBottom: isActive ? '2px solid #0d6efd' : '2px solid transparent',
    paddingBottom: 2,
  })

  return (
    <div style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <h2>Products Admin</h2>
        {user?.email && (
          <div style={{ fontSize: 14, color: '#444' }}>
            Welcome, <strong>{user.email}</strong> 👋
          </div>
        )}
      </div>

      <nav
        style={{
          display: 'flex',
          gap: 16,
          marginBottom: 20,
          alignItems: 'center',
          borderBottom: '1px solid #ddd',
          paddingBottom: 6,
        }}
      >
        <NavLink to="/categories" style={linkStyle}>
          Categories
        </NavLink>
        <NavLink to="/products" style={linkStyle}>
          Products
        </NavLink>
        <NavLink to="/bulk" style={linkStyle}>
          Bulk Upload
        </NavLink>
        <NavLink to="/reports" style={linkStyle}>
          Reports
        </NavLink>

        <button
          onClick={logout}
          style={{
            marginLeft: 'auto',
            background: '#eee',
            border: '1px solid #ccc',
            borderRadius: 4,
            padding: '4px 10px',
            cursor: 'pointer',
          }}
        >
          Logout
        </button>
      </nav>

      <div>{children}</div>
    </div>
  )
}
