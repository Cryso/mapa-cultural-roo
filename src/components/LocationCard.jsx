import LocationCategoryIcon from './LocationCategoryIcon.jsx'
import { safeExternalUrl, safePhoneNumber } from '../utils/safeExternalUrl.js'

function LocationCard({ location, index, selected, onSelect }) {
  const website = safeExternalUrl(location.website)
  const phone = safePhoneNumber(location.phone)
  const googleMapsUrl = safeExternalUrl(location.googleMapsUrl)
  const osmUrl = safeExternalUrl(location.osmUrl)
  const sources = (location.sources || []).map((source) => ({ ...source, url: safeExternalUrl(source.url) })).filter((source) => source.url)
  return (
    <article className={selected ? 'location-card is-selected' : 'location-card'}>
      <button className="location-card-main" type="button" onClick={onSelect} aria-pressed={selected}>
        <span className="location-number">{String(index).padStart(2, '0')}</span>
        <span className="location-card-copy">
          <span className="location-category"><LocationCategoryIcon category={location.category} />{location.category}</span>
          <strong>{location.name}</strong>
          {location.isSevenWonder && <span className="wonder-badge">✦ Uma das Sete Maravilhas</span>}
          <span className="location-address">{location.address}</span>
        </span>
        <span className="location-arrow" aria-hidden="true">↗</span>
      </button>
      <p className="location-description">{location.description}</p>
      {location.isPointOfInterest && (
        <div className="location-interest-details">
          <p>{location.recommendation}</p>
          {location.scheduleNote && <p className="location-interest-schedule">{location.scheduleNote}</p>}
          <div>
            {phone && <a href={`tel:${phone}`}>Ligar</a>}
            {website && <a href={website} target="_blank" rel="noopener noreferrer">Contato / informações ↗</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">{location.isOsm ? 'Abrir no Google Maps ↗' : 'Avaliações no Google Maps ↗'}</a>}
          {osmUrl && <a href={osmUrl} target="_blank" rel="noopener noreferrer">Ficha OpenStreetMap ↗</a>}
          {location.coordinates?.length === 2 && <a href={`https://www.google.com/maps/dir/?api=1&destination=${location.coordinates.join(',')}`} target="_blank" rel="noopener noreferrer">Como chegar ↗</a>}
          </div>
        </div>
      )}
      {location.history && <div className="location-history"><span>HISTÓRIA</span><p>{location.history}</p></div>}
      <details className="visit-access">
        <summary>Acessibilidade e condições de visita</summary>
        <p>O projeto ainda não confirmou itens como acesso sem degraus, sanitários e condições de visita. Essas informações precisam de fonte local ou vistoria antes de serem apresentadas como verificadas.</p>
      </details>
      <details className="location-sources">
        <summary>Informações e fontes</summary>
        {location.coordinateNote && <p>{location.coordinateNote}</p>}
        {sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
            {source.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </details>
    </article>
  )
}

export default LocationCard
