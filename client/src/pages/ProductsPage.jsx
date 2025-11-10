import React, { useEffect, useState } from 'react'
import { api } from '../api'
import { useLocation } from 'react-router-dom'

export default function ProductsPage() {
  const [rows, setRows] = useState([])
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [sort, setSort] = useState('')
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name: '', price: '', image: '', categoryId: '' })
  const [message, setMessage] = useState('') // ✅ for success message

  const location = useLocation()

  const load = async () => {
    const { data } = await api.get('/products', { params: { page, limit, sort, search } })
    setRows(data.rows)
    setPages(data.pages)
    setTotal(data.total)
  }

  const loadCats = async () => {
    const { data } = await api.get('/categories')
    setCategories(data)
    if (!form.categoryId && data.length) setForm((f) => ({ ...f, categoryId: data[0].id }))
  }

  useEffect(() => {
    loadCats()
  }, [])

  useEffect(() => {
    load()
  }, [page, limit, sort, search])

  // ✅ Detect redirect from Bulk Upload page
  useEffect(() => {
    if (location.state?.from === 'bulk') {
      setMessage('✅ Products uploaded successfully!')
      load()
      // Clear message after 3s
      const timer = setTimeout(() => setMessage(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  const add = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), categoryId: Number(form.categoryId) }
    await api.post('/products', payload)
    setForm({ name: '', price: '', image: '', categoryId: categories[0]?.id || '' })
    load()
  }

  const update = async (id) => {
    const name = prompt('Name:')
    if (!name) return
    await api.put(`/products/${id}`, { name })
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete product?')) return
    await api.delete(`/products/${id}`)
    load()
  }

  return (
    <div>
      <h3>Products</h3>

      {/* ✅ Success message */}
      {message && (
        <div
          style={{
            background: '#e8f5e9',
            border: '1px solid #81c784',
            color: '#2e7d32',
            padding: 10,
            borderRadius: 6,
            marginBottom: 12,
          }}
        >
          {message}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          placeholder="Search product or category"
          value={search}
          onChange={(e) => {
            setPage(1)
            setSearch(e.target.value)
          }}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="price:asc">Price ↑</option>
          <option value="price:desc">Price ↓</option>
        </select>
        <select
          value={limit}
          onChange={(e) => {
            setPage(1)
            setLimit(Number(e.target.value))
          }}
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>
              {n}/page
            </option>
          ))}
        </select>
      </div>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.category?.name}</td>
              <td>{r.price}</td>
              <td>{r.image ? <img src={r.image} alt="" width="48" /> : '-'}</td>
              <td>
                <button onClick={() => update(r.id)}>Edit</button>
                <button onClick={() => remove(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} / {pages} (Total {total})
        </span>
        <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>

      <hr />
      <h4>Add Product</h4>
      <form
        onSubmit={add}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, maxWidth: 500 }}
      >
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
        />
        <select
          value={form.categoryId}
          onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <button>Add</button>
      </form>
    </div>
  )
}
