import { useMemo, useState } from 'react'
import LocationCategoryIcon from './LocationCategoryIcon.jsx'
import { safeExternalUrl, safePhoneNumber } from '../utils/safeExternalUrl.js'

const pageSize = 6

function normalizeText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim()
}

function InterestPoints({ points, status, error, savedAt, dataTimestamp, onRetry, onExplore }) {
  const [activeType, setActiveType] = useState('Todos')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const types = useMemo(() => ['Todos', ...new Set(points.map((point) => point.category))], [points])
  const visiblePoints = useMemo(() => points.filter((point) => {
    const query = normalizeText(search)
    const matchesType = activeType === 'Todos' || point.category === activeType
    const content = normalizeText(`${point.name} ${point.address} ${point.category} ${point.description}`)
    return matchesType && (!query || content.includes(query))
  }), [activeType, points, search])
  const pageCount = Math.max(1, Math.ceil(visiblePoints.length / pageSize))
  const pagePoints = visiblePoints.slice((page - 1) * pageSize, page * pageSize)

  const updateType = (value) => { setActiveType(value); setPage(1) }
  const updateSearch = (value) => { setSearch(value); setPage(1) }

  return (
    <section className="interest-section" id="sabores-e-encontros" aria-labelledby="interest-title">
      <div className="interest-heading">
        <div>
          <p className="eyebrow">DESCOBERTA LOCAL</p>
          <h2 id="interest-title">Pontos de interesse mapeados</h2>
        </div>
        <p>Locais selecionados pelo projeto e registros comunitários do OpenStreetMap. Confira a ficha de origem antes de planejar a visita.</p>
      </div>
      <div className="interest-toolbar">
        <p><strong>{visiblePoints.length}</strong> locais encontrados{visiblePoints.length > 0 && ` · mostrando ${pagePoints.length} nesta página`}</p>
        <label className="interest-search">
          <span>Buscar</span>
          <input type="search" value={search} onChange={(event) => updateSearch(event.target.value)} placeholder="Nome ou bairro" aria-label="Buscar pontos de interesse por nome ou bairro" />
        </label>
        <label className="interest-filter">
          <span>Categoria</span>
          <select value={activeType} onChange={(event) => updateType(event.target.value)} aria-label="Filtrar pontos de interesse por categoria">
            {types.map((type) => {
              const count = type === 'Todos' ? points.length : points.filter((point) => point.category === type).length
              return <option key={type} value={type}>{type} ({count})</option>
            })}
          </select>
        </label>
      </div>
      {status === 'loading' && <p className="interest-api-status" role="status">Atualizando locais públicos do OpenStreetMap…</p>}
      {error && <div className="interest-api-status is-error" role="status"><span>{error}</span><button type="button" onClick={onRetry}>Tentar novamente</button></div>}
      <div className="interest-grid">
        {pagePoints.map((point) => {
          const phone = safePhoneNumber(point.phone)
          const website = safeExternalUrl(point.website)
          const googleMapsUrl = safeExternalUrl(point.googleMapsUrl)
          const osmUrl = safeExternalUrl(point.osmUrl)
          const sources = (point.sources || []).map((source) => ({ ...source, url: safeExternalUrl(source.url) })).filter((source) => source.url)
          return (
          <article className="interest-card" key={point.id}>
            <div className="interest-card-top">
              <span className="interest-category"><LocationCategoryIcon category={point.category} />{point.category}</span>
            </div>
            <h3>{point.name}</h3>
            <p className="interest-description">{point.description}</p>
            {point.recommendation && <p className="interest-recommendation">{point.recommendation}</p>}
            <p className="interest-address"><span aria-hidden="true">⌖</span>{point.address}</p>
            {point.scheduleNote && <p className="interest-schedule">{point.scheduleNote}</p>}
            {point.coordinateNote && <details className="interest-location-note"><summary>Precisão do marcador</summary><p>{point.coordinateNote}</p></details>}
            <div className="interest-links">
              {phone && <a href={`tel:${phone}`}>Ligar</a>}
              {website && <a href={website} target="_blank" rel="noopener noreferrer">Contato / informações ↗</a>}
              {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">{point.isOsm ? 'Abrir no Google Maps ↗' : 'Ver no Google Maps ↗'}</a>}
              {osmUrl && <a href={osmUrl} target="_blank" rel="noopener noreferrer">Ficha OpenStreetMap ↗</a>}
              {point.coordinates?.length === 2 && <a href={`https://www.google.com/maps/dir/?api=1&destination=${point.coordinates.join(',')}`} target="_blank" rel="noopener noreferrer">Como chegar ↗</a>}
            </div>
            <div className="interest-card-footer">
              <button type="button" onClick={() => onExplore(point.id)}>Ver no mapa <span aria-hidden="true">↗</span></button>
              {sources.length > 0 && <details className="interest-sources">
                <summary>Fontes</summary>
                <div>{sources.map((source) => <a href={source.url} key={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>)}</div>
              </details>}
            </div>
          </article>
          )
        })}
      </div>
      {visiblePoints.length === 0 && <p className="interest-empty">Nenhum local corresponde à busca e ao filtro escolhidos.</p>}
      {pageCount > 1 && <nav className="interest-pagination" aria-label="Paginação dos pontos de interesse">
        <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1}>← Anterior</button>
        <span>Página <strong>{page}</strong> de {pageCount}</span>
        <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount}>Próxima →</button>
      </nav>}
      <p className="interest-note">
        {points.filter((point) => point.isOsm).length} registros do OpenStreetMap{savedAt ? ` · consulta em ${new Date(savedAt).toLocaleString('pt-BR')}` : ''}{dataTimestamp ? ` · base OSM ${dataTimestamp}` : ''}. A extração regional é atualizada periodicamente, não necessariamente no instante da consulta. Cadastros podem estar incompletos ou duplicados; confirme horário, contato e funcionamento. Avaliações do Google são abertas externamente e não ficam armazenadas no projeto.
      </p>
    </section>
  )
}

export default InterestPoints
