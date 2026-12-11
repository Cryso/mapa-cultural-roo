import { useRef, useState } from 'react'
import locations from '../data/locations.json'

function MemoryHighlights({ onExplore }) {
  const memories = locations.filter((location) => location.history && !location.isPointOfInterest)
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateEdges = () => {
    const track = trackRef.current
    if (!track) return
    setAtStart(track.scrollLeft <= 2)
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2)
  }

  const moveCarousel = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
  }

  return (
    <section className="memory-section" id="memoria" aria-labelledby="memory-title">
      <div className="memory-section-heading">
        <div>
          <p className="eyebrow">MEMÓRIA LOCAL</p>
          <h2 id="memory-title">Histórias ligadas aos lugares</h2>
        </div>
        <p>Pequenos recortes documentados para conhecer a cidade além do mapa.</p>
      </div>
      <div className="memory-carousel">
        <button
          className="memory-carousel-arrow"
          type="button"
          onClick={() => moveCarousel(-1)}
          disabled={atStart}
          aria-label="Ver histórias anteriores"
        >
          <span aria-hidden="true">←</span>
        </button>
        <div
          className="memory-track"
          ref={trackRef}
          onScroll={updateEdges}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') moveCarousel(-1)
            if (event.key === 'ArrowRight') moveCarousel(1)
          }}
          tabIndex={0}
          aria-label={`Carrossel com ${memories.length} histórias locais`}
        >
          {memories.map((location) => (
            <article className="memory-highlight" key={location.id}>
              <span>{location.category}</span>
              <h3>{location.name}</h3>
              <p>{location.history}</p>
              <div>
                <button type="button" onClick={() => onExplore(location.id)}>Ver no mapa <span aria-hidden="true">↗</span></button>
                {location.sources[0] && <a href={location.sources[0].url} target="_blank" rel="noopener noreferrer">Fonte: {location.sources[0].label}</a>}
              </div>
            </article>
          ))}
        </div>
        <button
          className="memory-carousel-arrow"
          type="button"
          onClick={() => moveCarousel(1)}
          disabled={atEnd}
          aria-label="Ver próximas histórias"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="memory-position" aria-live="polite">{memories.length} histórias documentadas · use as setas para navegar</p>
    </section>
  )
}

export default MemoryHighlights
