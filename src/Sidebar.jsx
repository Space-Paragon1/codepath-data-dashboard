import {
  TYPE_LABELS,
  getMostCommonState,
  getMostCommonType,
  getUniqueStates,
  getWebsitePercent,
} from './utils'

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function Sidebar({
  search, setSearch,
  typeFilter, setTypeFilter,
  stateFilter, setStateFilter,
  allTypes, allStates,
  breweries, filtered,
}) {
  return (
    <aside className="sidebar">
      <section className="sidebar-section">
        <h2 className="sidebar-section-title">Overview</h2>
        <div className="sidebar-stats">
          <StatCard label="Total Breweries" value={breweries.length.toLocaleString()} />
          <StatCard label="States Covered" value={getUniqueStates(breweries)} />
          <StatCard label="Most Common Type" value={getMostCommonType(breweries)} />
          <StatCard label="Top State" value={getMostCommonState(breweries)} />
          <StatCard label="Have Website" value={getWebsitePercent(breweries)} />
        </div>
      </section>

      <section className="sidebar-section">
        <h2 className="sidebar-section-title">Filters</h2>
        <div className="sidebar-filters">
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

          <p className="results-count">
            Showing <strong>{filtered.length}</strong> of {breweries.length} breweries
          </p>
        </div>
      </section>
    </aside>
  )
}
