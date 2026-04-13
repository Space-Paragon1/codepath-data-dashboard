export const TYPE_LABELS = {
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

export const TYPE_COLORS = {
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

export function formatPhone(phone) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  return phone
}

export function TypeBadge({ type }) {
  const color = TYPE_COLORS[type] || '#6b7280'
  return (
    <span
      className="type-badge"
      style={{
        backgroundColor: color + '22',
        color,
        borderColor: color + '55',
      }}
    >
      {TYPE_LABELS[type] || type}
    </span>
  )
}

export function getMostCommonState(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.state) counts[b.state] = (counts[b.state] || 0) + 1
  }
  let max = 0, top = '—'
  for (const [state, count] of Object.entries(counts)) {
    if (count > max) { max = count; top = state }
  }
  return max > 0 ? `${top} (${max})` : '—'
}

export function getMostCommonType(breweries) {
  const counts = {}
  for (const b of breweries) {
    if (b.brewery_type) counts[b.brewery_type] = (counts[b.brewery_type] || 0) + 1
  }
  let max = 0, top = '—'
  for (const [type, count] of Object.entries(counts)) {
    if (count > max) { max = count; top = type }
  }
  return max > 0 ? `${TYPE_LABELS[top] || top} (${max})` : '—'
}

export function getUniqueStates(breweries) {
  return new Set(breweries.map(b => b.state).filter(Boolean)).size
}

export function getWebsitePercent(breweries) {
  if (!breweries.length) return '0%'
  const count = breweries.filter(b => b.website_url && b.website_url.trim()).length
  return Math.round((count / breweries.length) * 100) + '%'
}
