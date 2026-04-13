import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import BreweryDetail from './BreweryDetail'
import './App.css'

const API_URL = 'https://api.openbrewerydb.org/v1/breweries?per_page=200'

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
    const matchesSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      (b.city || '').toLowerCase().includes(search.toLowerCase())
    const matchesType = typeFilter === 'all' || b.brewery_type === typeFilter
    const matchesState = stateFilter === 'all' || b.state === stateFilter
    return matchesSearch && matchesType && matchesState
  })

  return (
    <BrowserRouter>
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

        <div className="app-body">
          <Sidebar
            search={search} setSearch={setSearch}
            typeFilter={typeFilter} setTypeFilter={setTypeFilter}
            stateFilter={stateFilter} setStateFilter={setStateFilter}
            allTypes={allTypes} allStates={allStates}
            breweries={breweries} filtered={filtered}
          />

          <div className="main-content">
            {loading && (
              <div className="loading">
                <div className="spinner" />
                <p>Fetching breweries...</p>
              </div>
            )}
            {error && (
              <div className="error-msg">Failed to load data: {error}</div>
            )}
            {!loading && !error && (
              <Routes>
                <Route path="/" element={<Dashboard breweries={breweries} filtered={filtered} />} />
                <Route path="/brewery/:id" element={<BreweryDetail breweries={breweries} />} />
              </Routes>
            )}
          </div>
        </div>

        <footer className="footer">
          <p>
            Data from{' '}
            <a href="https://www.openbrewerydb.org/" target="_blank" rel="noopener noreferrer">
              Open Brewery DB
            </a>{' '}
            — free &amp; open source
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}
