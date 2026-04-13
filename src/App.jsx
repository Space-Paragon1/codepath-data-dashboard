import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://api.openbrewerydb.org/v1/breweries?per_page=200'

const TYPE_LABELS = {
  micro: 'Micro',
  nano: 'Nano',
  regional: 'Regional',
  brewpub: 'Brewpub',
  large: 'Large',
  planning: 'Planning',
  bar: 'Bar',
  contract: 'Contract',
  proprietor: 'Proprietor',
  closed: 'Closed',
}

const TYPE_COLORS = {
  micro: '#f59e0b',
  nano: '#10b981',
  regional: '#3b82f6',
  brewpub: '#8b5cf6',
  large: '#ef4444',
  planning: '#6b7280',
  bar: '#ec4899',
  contract: '#14b8a6',
  proprietor: '#f97316',
  closed: '#64748b',
}

function StatCard({ label, value, sub }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  )
}

function TypeBadge({ type }) {
  return (
    <span
      className="type-badge"
      style={{ backgroundColor: (TYPE_COLORS[type] || '#6b7280') + '22', color: TYPE_COLORS[type] || '#6b7280', borderColor: (TYPE_COLORS[type] || '#6b7280') + '55' }}
    >
      {TYPE_LABELS[type] || type}
    </span>
  )
}

function BreweryRow({ brewery }) {
  const hasWebsite = brewery.website_url && brewery.website_url.trim() !== ''
  const location = [brewery.city, brewery.state].filter(Boolean).join(', ')

  return (
    <tr className="brewery-row">
      <td className="td-name">
        <div className="brewery-name">{brewery.name}</div>
        {hasWebsite && (
          <a href={brewery.website_url} target="_blank" rel="noopener noreferrer" className="brewery-link">
            Visit site ↗
          </a>
        )}
      </td>
      <td className="td-type">
        <TypeBadge type={brewery.brewery_type} />
      </td>
      <td className="td-location">{location || '—'}</td>
      <td className="td-phone">{brewery.phone ? formatPhone(brewery.phone) : '—'}</td>
      <td className="td-street">{brewery.street || '—'}</td>
    </tr>
  )
}

function formatPhone(phone) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  return phone
}

function getMostCommonState(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.state) counts[b.state] = (counts[b.state] || 0) + 1
  }
  let max = 0
  let top = '—'
  for (const [state, count] of Object.entries(counts)) {
    if (count > max) { max = count; top = state }
  }
  return `${top} (${max})`
}

function getMostCommonType(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.brewery_type) counts[b.brewery_type] = (counts[b.brewery_type] || 0) + 1
  }
  let max = 0
  let top = '—'
  for (const [type, count] of Object.entries(counts)) {
    if (count > max) { max = count; top = type }
  }
  return `${TYPE_LABELS[top] || top} (${max})`
}

function getUniqueStates(breweries) {
  return new Set(breweries.map(b => b.state).filter(Boolean)).size
}

function getWebsitePercent(breweries) {
  if (!breweries.length) return '0%'
  const count = breweries.filter(b => b.website_url && b.website_url.trim()).length
  return Math.round((count / breweries.length) * 100) + '%'
}

export default function App() {
  const [breweries, setBreweries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [stateFilter, setStateFilter] = useState('all')

  useEffect(() => {
    async function fetchBreweries() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error(`HTTP error ${response.status}`)
        const data = await response.json()
        setBreweries(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchBreweries()
  }, [])

  const allTypes = ['all', ...Array.from(new Set(breweries.map(b => b.brewery_type).filter(Boolean))).sort()]
  const allStates = ['all', ...Array.from(new Set(breweries.map(b => b.state).filter(Boolean))).sort()]

  const filtered = breweries.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
      (b.city || '').toLowerCase().includes(search.toLowerCase())
    const matchesType = typeFilter === 'all' || b.brewery_type === typeFilter
    const matchesState = stateFilter === 'all' || b.state === stateFilter
    return matchesSearch && matchesType && matchesState
  })

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-title">
            <span className="header-icon">🍺</span>
            <div>
              <h1>Brewery Dashboard</h1>
              <p className="header-sub">Powered by Open Brewery DB</p>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Fetching breweries...</p>
          </div>
        )}

        {error && (
          <div className="error-msg">
            Failed to load data: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="stats-section">
              <h2 className="section-title">Overview</h2>
              <div className="stats-grid">
                <StatCard label="Total Breweries" value={breweries.length.toLocaleString()} />
                <StatCard label="States Covered" value={getUniqueStates(breweries)} sub="unique U.S. states" />
                <StatCard label="Most Common Type" value={getMostCommonType(breweries)} />
                <StatCard label="Top State" value={getMostCommonState(breweries)} />
                <StatCard label="Have Website" value={getWebsitePercent(breweries)} sub="of all breweries" />
              </div>
            </section>

            <section className="list-section">
              <h2 className="section-title">Browse Breweries</h2>

              <div className="controls">
                <div className="search-wrap">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name or city..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && (
                    <button className="clear-btn" onClick={() => setSearch('')}>✕</button>
                  )}
                </div>

                <select
                  className="filter-select"
                  value={typeFilter}
                  onChange={e => setTypeFilter(e.target.value)}
                >
                  <option value="all">All Types</option>
                  {allTypes.filter(t => t !== 'all').map(t => (
                    <option key={t} value={t}>{TYPE_LABELS[t] || t}</option>
                  ))}
                </select>

                <select
                  className="filter-select"
                  value={stateFilter}
                  onChange={e => setStateFilter(e.target.value)}
                >
                  <option value="all">All States</option>
                  {allStates.filter(s => s !== 'all').map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="results-count">
                Showing <strong>{filtered.length}</strong> of {breweries.length} breweries
              </div>

              {filtered.length === 0 ? (
                <div className="no-results">No breweries match your filters.</div>
              ) : (
                <div className="table-wrap">
                  <table className="brewery-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Location</th>
                        <th>Phone</th>
                        <th>Street</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(b => (
                        <BreweryRow key={b.id} brewery={b} />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Data from <a href="https://www.openbrewerydb.org/" target="_blank" rel="noopener noreferrer">Open Brewery DB</a> — free &amp; open source</p>
      </footer>
    </div>
  )
}
