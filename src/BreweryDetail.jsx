import { useParams, Link } from 'react-router-dom'
import { TypeBadge, TYPE_LABELS, formatPhone } from './utils'

const TYPE_DESCRIPTIONS = {
  micro: 'A micro brewery produces fewer than 15,000 barrels of beer per year, with 75% or more of its beer sold off-site.',
  nano: 'A nano brewery is an extremely small operation, typically producing fewer than 15 barrels per year.',
  regional: 'A regional brewery produces between 15,000 and 6,000,000 barrels per year and distributes widely.',
  brewpub: 'A brewpub is a restaurant-brewery that sells 25% or more of its beer on site. The beer is mainly brewed for sale in the restaurant.',
  large: 'A large brewery produces more than 6,000,000 barrels per year, typically a major national brand.',
  planning: 'This brewery is in the planning stages and has not yet opened for business.',
  bar: 'A bar that primarily serves beer, often specializing in craft and independent beers.',
  contract: 'A contract brewery hires another brewery to produce its beer. It handles marketing and sales but not production.',
  proprietor: 'A proprietor brewery operates as a separate legal entity within another brewery under a licensing agreement.',
  closed: 'This brewery has permanently closed its doors.',
}

function DetailField({ label, children }) {
  return (
    <div className="detail-field">
      <span className="detail-field-label">{label}</span>
      <span className="detail-field-value">{children}</span>
    </div>
  )
}

export default function BreweryDetail({ breweries }) {
  const { id } = useParams()
  const brewery = breweries.find(b => b.id === id)

  if (!brewery) {
    return (
      <div className="detail-not-found">
        <p>Brewery not found.</p>
        <Link to="/" className="back-link">← Back to Dashboard</Link>
      </div>
    )
  }

  const related = breweries
    .filter(b => b.id !== brewery.id && b.city === brewery.city && b.city)
    .slice(0, 5)

  const hasCoords = brewery.latitude && brewery.longitude
  const mapUrl = hasCoords
    ? `https://www.google.com/maps/search/?api=1&query=${brewery.latitude},${brewery.longitude}`
    : null

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← Back to Dashboard</Link>

      <div className="detail-header">
        <div className="detail-header-left">
          <h2 className="detail-name">{brewery.name}</h2>
          <div className="detail-badges">
            <TypeBadge type={brewery.brewery_type} />
          </div>
        </div>
        {brewery.website_url && (
          <a
            href={brewery.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-website-btn"
          >
            Visit Website ↗
          </a>
        )}
      </div>

      {TYPE_DESCRIPTIONS[brewery.brewery_type] && (
        <p className="type-description">{TYPE_DESCRIPTIONS[brewery.brewery_type]}</p>
      )}

      <div className="detail-grid">
        <div className="detail-card">
          <h3 className="detail-card-title">📍 Location</h3>
          {(brewery.street || brewery.address_1) && (
            <DetailField label="Street">{brewery.street || brewery.address_1}</DetailField>
          )}
          {brewery.address_2 && <DetailField label="">{brewery.address_2}</DetailField>}
          {brewery.address_3 && <DetailField label="">{brewery.address_3}</DetailField>}
          <DetailField label="City">{brewery.city || '—'}</DetailField>
          <DetailField label="State">{brewery.state || brewery.state_province || '—'}</DetailField>
          <DetailField label="Postal Code">{brewery.postal_code || '—'}</DetailField>
          <DetailField label="Country">{brewery.country || '—'}</DetailField>
          {hasCoords && (
            <div className="detail-field">
              <span className="detail-field-label">Map</span>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="detail-map-link">
                {parseFloat(brewery.latitude).toFixed(4)}, {parseFloat(brewery.longitude).toFixed(4)} — Open in Google Maps ↗
              </a>
            </div>
          )}
        </div>

        <div className="detail-card">
          <h3 className="detail-card-title">📞 Contact & Info</h3>
          <DetailField label="Phone">
            {brewery.phone ? formatPhone(brewery.phone) : '—'}
          </DetailField>
          <div className="detail-field">
            <span className="detail-field-label">Website</span>
            {brewery.website_url ? (
              <a href={brewery.website_url} target="_blank" rel="noopener noreferrer" className="brewery-link">
                {brewery.website_url}
              </a>
            ) : (
              <span className="detail-field-value">—</span>
            )}
          </div>
          <DetailField label="Type">
            {TYPE_LABELS[brewery.brewery_type] || brewery.brewery_type || '—'}
          </DetailField>
          <DetailField label="DB ID">
            <span className="detail-id">{brewery.id}</span>
          </DetailField>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h3 className="section-title">More Breweries in {brewery.city}</h3>
          <div className="related-list">
            {related.map(b => (
              <Link key={b.id} to={`/brewery/${b.id}`} className="related-card">
                <span className="related-name">{b.name}</span>
                <TypeBadge type={b.brewery_type} />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
