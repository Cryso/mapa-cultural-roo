import { useCallback, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import LocationCard from './components/LocationCard.jsx'
import MapView from './components/MapView.jsx'
import MemoryHighlights from './components/MemoryHighlights.jsx'
import MemoryContribution from './components/MemoryContribution.jsx'
import InterestPoints from './components/InterestPoints.jsx'
import locations from './data/locations.json'
import { mergeInterestLocations, useOverpassPoints } from './hooks/useOverpassPoints.js'
import './App.css'

const culturalLocations = locations.filter((location) => !location.isPointOfInterest)
const interestLocations = locations.filter((location) => location.isPointOfInterest)

function App() {
  const pageSize = 5
  const [activeMode, setActiveMode] = useState('culture')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [selectedLocationId, setSelectedLocationId] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchText, setSearchText] = useState('')
  const overpass = useOverpassPoints(activeMode === 'interest')
  const allInterestLocations = useMemo(() => mergeInterestLocations(interestLocations, overpass.points), [overpass.points])

  const modeLocations = activeMode === 'interest' ? allInterestLocations : culturalLocations
  const categories = useMemo(() => [
    'Todos',
    ...(activeMode === 'culture' ? ['Sete Maravilhas'] : []),
    ...new Set(modeLocations.map((location) => location.category)),
  ], [activeMode, modeLocations])
  const categoryCounts = useMemo(() => Object.fromEntries(categories.map((category) => [
    category,
    category === 'Todos' ? modeLocations.length : category === 'Sete Maravilhas'
      ? modeLocations.filter((location) => location.isSevenWonder).length
      : modeLocations.filter((location) => location.category === category).length,
  ])), [categories, modeLocations])

  const filteredLocations = useMemo(() => {
    const normalizedSearch = searchText.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim()
    return modeLocations.filter((location) => {
      const matchesCategory = activeCategory === 'Todos'
        || (activeCategory === 'Sete Maravilhas' ? location.isSevenWonder : location.category === activeCategory)
      const haystack = `${location.name} ${location.address} ${location.category} ${location.description}`
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
      return matchesCategory && (!normalizedSearch || haystack.includes(normalizedSearch))
    })
  }, [activeCategory, modeLocations, searchText])
  const pageCount = Math.max(1, Math.ceil(filteredLocations.length / pageSize))
  const pageLocations = filteredLocations.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const handleSelectLocation = useCallback((locationId) => {
    setSelectedLocationId(locationId)
  }, [])

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setSelectedLocationId(null)
    setCurrentPage(1)
  }

  const handleModeChange = (mode) => {
    setActiveMode(mode)
    setActiveCategory('Todos')
    setSelectedLocationId(null)
    setCurrentPage(1)
    setSearchText('')
  }

  const handleExploreLocation = (locationId) => {
    const location = [...locations, ...overpass.points].find((item) => item.id === locationId)
    if (!location) return
    const mode = location.isPointOfInterest ? 'interest' : 'culture'
    const modeIndex = (mode === 'interest' ? allInterestLocations : culturalLocations)
      .findIndex((item) => item.id === locationId)
    const locationIndex = modeIndex
    if (locationIndex < 0) return
    setActiveMode(mode)
    setActiveCategory('Todos')
    setCurrentPage(Math.floor(locationIndex / pageSize) + 1)
    setSelectedLocationId(locationId)
    document.getElementById('explorar')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell" id="top">
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <Header activeMode={activeMode} />
      <main id="main-content">
        <section className="intro-section">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> CULTURA, MEMÓRIA E TERRITÓRIO</p>
            <h1>Rondonópolis tem histórias que merecem ser <em>encontradas.</em></h1>
            <p className="intro-description">
              Um mapa aberto para descobrir espaços culturais, patrimônios e pontos de memória da cidade.
            </p>
            <a className="intro-link" href="#explorar">Explore o mapa <span aria-hidden="true">↓</span></a>
          </div>
          <div className="intro-aside" aria-label="Abrangência do projeto">
            <div className="city-seal" aria-hidden="true"><span>ROO</span><i /></div>
            <p>Feito para Rondonópolis</p>
            <span>Mato Grosso · Brasil</span>
          </div>
        </section>

        <section className="explore-section" id="explorar" aria-labelledby="explore-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GUIA CULTURAL</p>
              <h2 id="explore-title">Explore a cidade</h2>
            </div>
            <div className="explore-controls">
              <div className="explore-mode-toggle" id="pontos-de-interesse" role="group" aria-label="Escolher o que mostrar no mapa">
                <button type="button" aria-pressed={activeMode === 'culture'} className={activeMode === 'culture' ? 'is-active' : ''} onClick={() => handleModeChange('culture')}>Pontos culturais</button>
                <button type="button" aria-pressed={activeMode === 'interest'} className={activeMode === 'interest' ? 'is-active' : ''} onClick={() => handleModeChange('interest')}>Pontos de interesse</button>
              </div>
              <p className="results-count"><strong>{filteredLocations.length.toString().padStart(2, '0')}</strong> locais no mapa</p>
            </div>
          </div>

          {activeMode === 'culture' && <div className="wonders-callout">
            <div><span className="wonders-star" aria-hidden="true">✦</span><p><strong>Sete Maravilhas de Rondonópolis</strong><br />Patrimônios e lugares escolhidos em votação popular realizada em 2007.</p></div>
            <button type="button" onClick={() => handleCategoryChange('Sete Maravilhas')}>Ver as 7 maravilhas <span aria-hidden="true">→</span></button>
          </div>}

          <div className="explore-layout">
            <div className="map-panel">
              <div className="map-panel-heading">
                <div className="map-live-dot" />
                <span>MAPA DE RONDONÓPOLIS</span>
                <span className="map-heading-note">Arraste; use o scroll para zoom</span>
              </div>
              <MapView
                locations={filteredLocations}
                selectedLocationId={selectedLocationId}
                onSelectLocation={handleSelectLocation}
              />
              <div className="map-caption">
                <span><span className="legend-dot" /> {filteredLocations.length} pontos no filtro <span className="regional-legend">· Cidade de Pedra fica na zona rural</span></span>
                <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">Encontrou algo para corrigir?</a>
              </div>
            </div>

            <aside className="locations-panel" aria-label="Locais do mapa">
              <div className="locations-panel-top">
                <div>
                  <p className="eyebrow">ENCONTRE UM LUGAR</p>
                  <h3>{activeMode === 'interest' ? 'Pontos de interesse' : 'Pontos culturais'}</h3>
                </div>
                <span className="list-count">{filteredLocations.length}</span>
              </div>
              <CategoryFilter
                categories={categories}
                categoryCounts={categoryCounts}
                activeCategory={activeCategory}
                onChange={handleCategoryChange}
              />
              <label className="location-search">
                <span>BUSCAR LOCAL</span>
                <input type="search" value={searchText} onChange={(event) => { setSearchText(event.target.value); setCurrentPage(1); setSelectedLocationId(null) }} placeholder="Nome, bairro ou categoria" aria-label="Buscar por nome, bairro ou categoria" />
              </label>
              <div className="location-list">
                {pageLocations.map((location, index) => (
                  <LocationCard
                    key={location.id}
                    location={location}
                    index={(currentPage - 1) * pageSize + index + 1}
                    selected={selectedLocationId === location.id}
                    onSelect={() => handleSelectLocation(location.id)}
                  />
                ))}
              </div>
              <nav className="pagination" aria-label={`Paginação dos ${activeMode === 'interest' ? 'pontos de interesse' : 'pontos culturais'}`}>
                <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} aria-label="Página anterior">← Anterior</button>
                <span>Página <strong>{currentPage}</strong> de {pageCount}</span>
                <button type="button" onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))} disabled={currentPage === pageCount} aria-label="Próxima página">Próxima →</button>
              </nav>
              {activeMode === 'interest' ? (
                <div className="data-note osm-status" aria-live="polite">
                  <span>{overpass.status === 'loading' ? 'Buscando locais públicos no OpenStreetMap…' : overpass.points.length ? `${overpass.points.length} locais comunitários carregados do OpenStreetMap.` : overpass.status === 'ready' ? 'Consulta concluída; nenhum local adicional encontrado no recorte.' : 'Locais comunitários do OpenStreetMap ainda não carregados.'}</span>
                  {overpass.savedAt > 0 && <span>Consulta: {new Date(overpass.savedAt).toLocaleString('pt-BR')}{overpass.dataTimestamp ? ` · dados OSM: ${overpass.dataTimestamp}` : ''}</span>}
                  {overpass.error && <span className="osm-error">{overpass.error}</span>}
                  {(overpass.status === 'error' || overpass.status === 'stale') && <button type="button" onClick={overpass.retry}>Tentar novamente</button>}
                  <span>Dados colaborativos e sujeitos a lacunas; confirme as informações antes da visita. Fonte: © OpenStreetMap contributors.</span>
                </div>
              ) : <p className="data-note">A base inicial reúne locais com fontes públicas identificadas. Novos pontos entram após conferência das informações.</p>}
            </aside>
          </div>
        </section>

        {activeMode === 'interest' ? (
          <InterestPoints
            points={allInterestLocations}
            status={overpass.status}
            error={overpass.error}
            savedAt={overpass.savedAt}
            dataTimestamp={overpass.dataTimestamp}
            onRetry={overpass.retry}
            onExplore={handleExploreLocation}
          />
        ) : (
          <>
            <MemoryHighlights onExplore={handleExploreLocation} />
            <MemoryContribution />
          </>
        )}

        <section className="about-strip" id="sobre" aria-label="Sobre o projeto">
          <div className="about-mark" aria-hidden="true">M</div>
          <p><strong>Mapa Cultural ROO</strong> organiza informações públicas para aproximar moradores, estudantes e visitantes da cultura local.</p>
          <a href="https://rondonopolis.mt.gov.br/cidade/atrativos-culturais/" target="_blank" rel="noopener noreferrer">Conheça as fontes <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="site-footer">
        <span>MAPA CULTURAL ROO</span>
        <span>Um projeto aberto de difusão cultural</span>
        <span>Mapa © OpenStreetMap contributors</span>
      </footer>
    </div>
  )
}

export default App
