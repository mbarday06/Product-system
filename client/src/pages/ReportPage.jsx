import React, { useState } from 'react'
import { api } from '../api'

export default function ReportPage() {
  const [search, setSearch] = useState('')
  const [format, setFormat] = useState('csv')

  const download = async () => {
    try {
      const { data } = await api.get('/reports', {
        params: { format, search },
        responseType: 'blob', // 👈 important for file downloads
      })

      const blob = new Blob([data], {
        type:
          format === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : 'text/csv',
      })
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = format === 'xlsx' ? 'products.xlsx' : 'products.csv'
      link.click()
    } catch (err) {
      alert('Download failed: ' + (err.response?.data?.error || err.message))
    }
  }

  return (
    <div>
      <h3>Reports</h3>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          placeholder="Filter (product or category)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="csv">CSV</option>
          <option value="xlsx">XLSX</option>
        </select>
        <button onClick={download}>Download</button>
      </div>
    </div>
  )
}
