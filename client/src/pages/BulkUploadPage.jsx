import React, { useState } from 'react'
import { api } from '../api'
import { useNavigate } from 'react-router-dom'

export default function BulkUploadPage() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setResult(null)
    setError('')

    if (!file) {
      setError('⚠️ Please select a CSV file first.')
      return
    }

    const form = new FormData()
    form.append('file', file)

    try {
      setLoading(true)
      const { data } = await api.post('/bulk-upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setResult(data)

      // ✅ Auto-refresh after short delay
      setTimeout(() => {
        navigate('/products') // go to products page
      }, 2000)
    } catch (err) {
      setError(err.response?.data?.error || '❌ Upload failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <h3>📦 Bulk Upload</h3>
      <p>
        Upload a CSV with columns: <b>name, price, category, image</b>
      </p>

      <form onSubmit={submit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0])} />
        <button
          type="submit"
          disabled={loading}
          style={{
            background: loading ? '#ccc' : '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            padding: '6px 14px',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>

      {loading && (
        <div style={{ marginTop: 12, color: '#555' }}>
          <span>⏳ Uploading file... Please wait.</span>
        </div>
      )}

      {error && (
        <div
          style={{
            background: '#ffebee',
            color: '#c62828',
            border: '1px solid #ef9a9a',
            padding: 10,
            borderRadius: 6,
            marginTop: 12,
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          style={{
            background: '#e8f5e9',
            border: '1px solid #81c784',
            padding: 12,
            borderRadius: 6,
            marginTop: 16,
          }}
        >
          <h4 style={{ margin: '0 0 8px 0' }}>{result.message}</h4>
          <p><strong>Processed:</strong> {result.summary?.processed}</p>
          <p><strong>Time:</strong> {new Date(result.summary?.timestamp).toLocaleString()}</p>
          <p style={{ fontSize: '0.9em', color: '#555' }}>{result.summary?.note}</p>
          <p style={{ marginTop: 10, color: '#2e7d32' }}>
            Redirecting to <b>Products</b> page...
          </p>
        </div>
      )}
    </div>
  )
}
