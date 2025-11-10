import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function DashboardPage() {
  const [data, setData] = useState({ categories: [], products: [], categoryCount: 0, productCount: 0 })
  const [newProduct, setNewProduct] = useState({ name: '', price: '', categoryid: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get('http://localhost:4000/api/dashboard')
      setData(data)
      setLoading(false)
    } catch (err) {
      console.error(err)
    }
  }

  const addProduct = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:4000/api/products', newProduct)
      alert('Product added!')
      setNewProduct({ name: '', price: '', categoryid: '' })
      fetchDashboard()
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add product')
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
        <div style={{ flex: 1, border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
          <h3>Summary</h3>
          <p><b>Categories:</b> {data.categoryCount}</p>
          <p><b>Products:</b> {data.productCount}</p>
        </div>

        <div style={{ flex: 2, border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
          <h3>Add Product</h3>
          <form onSubmit={addProduct} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              placeholder="Product name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              required
            />
            <input
              placeholder="Price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              required
            />
            <select
              value={newProduct.categoryid}
              onChange={(e) => setNewProduct({ ...newProduct, categoryid: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              {data.categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <button type="submit">Add Product</button>
          </form>
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <h3>Recent Products</h3>
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {data.products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category?.name}</td>
                <td>{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
