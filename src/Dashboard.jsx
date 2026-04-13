import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { TYPE_LABELS, TYPE_COLORS, TypeBadge, formatPhone } from './utils'

function getTypeChartData(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.brewery_type) counts[b.brewery_type] = (counts[b.brewery_type] || 0) + 1
  }
  return Object.entries(counts)
    .map(([type, count]) => ({
      name: TYPE_LABELS[type] || type,
      count,
      color: TYPE_COLORS[type] || '#6b7280',
    }))
    .sort((a, b) => b.count - a.count)
}

function getStateChartData(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.state) counts[b.state] = (counts[b.state] || 0) + 1
  }
  return Object.entries(counts)
    .map(([state, count]) => ({ name: state, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)
}

const TOOLTIP_STYLE = {
  contentStyle: {
    background: '#1a1d2e',
    border: '1px solid #2d3045',
    borderRadius: '8px',
    fontSize: '0.82rem',
  },
  labelStyle: { color: '#f1f5f9' },
  cursor: { fill: '#ffffff08' },
}

function TypeChart({ breweries }) {
  const data = getTypeChartData(breweries)
  return (
    <div className="chart-card">
      <h3 className="chart-title">Breweries by Type</h3>
      <p className="chart-desc">
        Distribution across all brewery types — micro breweries dominate the craft scene
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 24, top: 4, bottom: 4 }}>
          <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} width={72} axisLine={false} tickLine={false} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={20}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function StateChart({ breweries }) {
  const data = getStateChartData(breweries)
  return (
    <div className="chart-card">
      <h3 className="chart-title">Top 10 States by Brewery Count</h3>
      <p className="chart-desc">
        California and Colorado lead in craft brewery density
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 24, top: 4, bottom: 4 }}>
          <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} width={100} axisLine={false} tickLine={false} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} maxBarSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function BreweryRow({ brewery }) {
  const hasWebsite = brewery.website_url && brewery.website_url.trim() !== ''
  const location = [brewery.city, brewery.state].filter(Boolean).join(', ')

  return (
    <tr className="brewery-row">
      <td className="td-name">
        <Link to={`/brewery/${brewery.id}`} className="brewery-name-link">
          {brewery.name}
        </Link>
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

export default function Dashboard({ breweries, filtered }) {
  const [showCharts, setShowCharts] = useState(true)

  return (
    <div className="dashboard">
      <section className="charts-section">
        <div className="section-header">
          <h2 className="section-title">Data Insights</h2>
          <button className="toggle-btn" onClick={() => setShowCharts(v => !v)}>
            {showCharts ? 'Hide Charts ▲' : 'Show Charts ▼'}
          </button>
        </div>
        {showCharts && (
          <div className="charts-grid">
            <TypeChart breweries={breweries} />
            <StateChart breweries={breweries} />
          </div>
        )}
      </section>

      <section className="list-section">
        <h2 className="section-title">Browse Breweries</h2>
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
    </div>
  )
}
