import { createElement } from 'react'
import { getLocationIconNode } from '../utils/locationIcon.js'

function LocationCategoryIcon({ category, size = 15, className = '' }) {
  const children = getLocationIconNode(category).map(([tag, attributes], index) => createElement(tag, { ...attributes, key: index }))
  return (
    <svg className={`category-icon ${className}`.trim()} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export default LocationCategoryIcon
