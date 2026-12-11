import { useEffect, useRef, useState } from 'react'

function CategoryFilter({ categories, categoryCounts = {}, activeCategory, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!filterRef.current?.contains(event.target)) setIsOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <div className="category-filter" ref={filterRef}>
      <button className="filter-trigger" type="button" aria-expanded={isOpen} aria-controls="category-filter-menu" onClick={() => setIsOpen((open) => !open)}>
        <span><small>FILTRAR POR</small><strong>{activeCategory}</strong></span>
        <span className={isOpen ? 'filter-chevron is-open' : 'filter-chevron'} aria-hidden="true">⌄</span>
      </button>
      {isOpen && (
        <div className="filter-menu" id="category-filter-menu" role="menu" aria-label="Categorias">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="menuitemradio"
              aria-checked={activeCategory === category}
              className={activeCategory === category ? 'filter-option is-active' : 'filter-option'}
              onClick={() => { onChange(category); setIsOpen(false) }}
            >
              <span>{category}</span>
              <span className="filter-option-meta"><small>{categoryCounts[category] ?? 0}</small>{activeCategory === category && <span aria-hidden="true">✓</span>}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CategoryFilter
