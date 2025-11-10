import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function CategoriesPage() {
  const [name, setName] = useState('')
  const [list, setList] = useState([])

  const load = async () => {
    const { data } = await api.get('/categories')
    setList(data)
  }
  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await api.post('/categories', { name })
    setName('')
    load()
  }

  const update = async (id) => {
    const newName = prompt('New name:')
    if (!newName) return
    await api.put(`/categories/${id}`, { name: newName })
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete category and its products?')) return
    await api.delete(`/categories/${id}`)
    load()
  }

  return (
    <div>
      <h3>Categories</h3>
      <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Category name" />
        <button>Add</button>
      </form>
      <ul>
        {list.map(c => (
          <li key={c.id}>
            {c.name} &nbsp;
            <button onClick={()=>update(c.id)}>Edit</button>
            <button onClick={()=>remove(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
