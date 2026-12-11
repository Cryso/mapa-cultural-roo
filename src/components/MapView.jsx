import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getLocationIconNode } from '../utils/locationIcon.js'
import { safeExternalUrl } from '../utils/safeExternalUrl.js'

function buildPopupContent(location) {
  const container = document.createElement('article')
  container.className = 'map-location-popup'

  const photoSearchLink = document.createElement('a')
  photoSearchLink.className = 'map-popup-search-photos'
  photoSearchLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.name}, Rondonópolis MT`)}`
  photoSearchLink.target = '_blank'
  photoSearchLink.rel = 'noopener noreferrer'
  photoSearchLink.textContent = 'Buscar fotos deste local ↗'
  container.append(photoSearchLink)

  const category = document.createElement('p')
  category.className = 'map-popup-category'
  category.textContent = location.category
  container.append(category)

  const heading = document.createElement('h3')
  heading.textContent = location.name
  container.append(heading)

  const description = document.createElement('p')
  description.className = 'map-popup-description'
  description.textContent = location.description || location.recommendation || 'Local cadastrado no mapa cultural de Rondonópolis.'
  container.append(description)

  if (location.address) {
    const address = document.createElement('p')
    address.className = 'map-popup-address'
    address.textContent = location.address
    container.append(address)
  }

  const links = document.createElement('div')
  links.className = 'map-popup-links'
  const mapLink = document.createElement('a')
  mapLink.href = `https://www.openstreetmap.org/?mlat=${encodeURIComponent(location.coordinates[0])}&mlon=${encodeURIComponent(location.coordinates[1])}#map=17/${encodeURIComponent(location.coordinates[0])}/${encodeURIComponent(location.coordinates[1])}`
  mapLink.target = '_blank'
  mapLink.rel = 'noopener noreferrer'
  mapLink.textContent = 'Ver no OpenStreetMap ↗'
  links.append(mapLink)
  const source = location.sources?.[0] || (location.osmUrl ? { url: location.osmUrl, label: 'Fonte do local' } : null)
  const sourceUrl = safeExternalUrl(source?.url)
  if (sourceUrl) {
    const sourceLink = document.createElement('a')
    sourceLink.href = sourceUrl
    sourceLink.target = '_blank'
    sourceLink.rel = 'noopener noreferrer'
    sourceLink.textContent = 'Fonte das informações ↗'
    links.append(sourceLink)
  }
  container.append(links)
  return container
}

function createPinIcon(category, selected) {
  const iconMarkup = getLocationIconNode(category).map(([tag, attributes]) => {
    const serialized = Object.entries(attributes).map(([name, value]) => {
      const svgName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
      const escaped = String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
      return `${svgName}="${escaped}"`
    }).join(' ')
    return `<${tag} ${serialized}/>`
  }).join('')
  const iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconMarkup}</svg>`
  return L.divIcon({
    className: `map-pin-wrap${selected ? ' is-selected' : ''}`,
    html: `<span class="map-pin-core">${iconSvg}</span>`,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  })
}

function MapView({ locations, selectedLocationId, onSelectLocation }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined

    const map = L.map(containerRef.current, { scrollWheelZoom: true, zoomControl: true }).setView([-16.47, -54.63], 12)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    mapRef.current = map
    markersRef.current = L.layerGroup().addTo(map)
    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !markersRef.current) return undefined

    if (selectedLocationId) {
      const selectedLocation = locations.find((location) => location.id === selectedLocationId)
      if (selectedLocation) map.flyTo(selectedLocation.coordinates, Math.max(map.getZoom(), 15), { duration: 0.65 })
    } else if (locations.length > 1) {
      const overviewLocations = locations.filter((location) => !location.isRegional)
      map.fitBounds(L.latLngBounds((overviewLocations.length ? overviewLocations : locations).map((location) => location.coordinates)), { padding: [42, 42], maxZoom: 12 })
    } else if (locations.length === 1) {
      map.flyTo(locations[0].coordinates, 12, { duration: 0.65 })
    }

    const renderMarkers = () => {
      markersRef.current.clearLayers()
      const groups = new Map()
      locations.forEach((location) => {
        const point = map.latLngToLayerPoint(location.coordinates)
        const key = `${Math.floor(point.x / 48)}:${Math.floor(point.y / 48)}`
        if (!groups.has(key)) groups.set(key, [])
        groups.get(key).push(location)
      })

      groups.forEach((group) => {
        if (group.length > 1) {
          const bounds = L.latLngBounds(group.map((location) => location.coordinates))
          L.marker(bounds.getCenter(), {
            icon: L.divIcon({ className: 'map-cluster-wrap', html: `<span class="map-cluster-core">${group.length}</span>`, iconSize: [42, 42], iconAnchor: [21, 21] }),
            keyboard: true,
            title: `${group.length} locais próximos`,
          }).on('click', () => map.fitBounds(bounds, { padding: [36, 36], maxZoom: Math.min(18, map.getZoom() + 3) })).addTo(markersRef.current)
          return
        }

        const location = group[0]
        const marker = L.marker(location.coordinates, {
          icon: createPinIcon(location.category, selectedLocationId === location.id),
          title: location.name,
          alt: location.name,
        }).addTo(markersRef.current)
        const tooltip = document.createElement('span')
        tooltip.textContent = location.name
        marker.bindTooltip(tooltip, { direction: 'top', offset: [0, -16] })
        marker.on('click', () => onSelectLocation(selectedLocationId === location.id ? null : location.id))
      })
    }

    renderMarkers()
    map.on('moveend zoomend', renderMarkers)
    return () => map.off('moveend zoomend', renderMarkers)
  }, [locations, onSelectLocation, selectedLocationId])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return undefined
    const location = locations.find((item) => item.id === selectedLocationId)
    if (!location) {
      map.closePopup()
      return undefined
    }

    let leafletPopup = null
    const openPopup = () => {
      const popupContent = buildPopupContent(location)
      const mapSize = map.getSize()
      const markerPoint = map.latLngToContainerPoint(location.coordinates)
      const popupWidth = Math.min(340, Math.max(250, mapSize.x - 48))
      const side = markerPoint.x < mapSize.x / 2 ? 1 : -1
      const horizontalOffset = side * (popupWidth / 2 + 44)
      leafletPopup = L.popup({
        className: `map-location-popup-shell ${side > 0 ? 'opens-right' : 'opens-left'}`,
        maxWidth: popupWidth,
        minWidth: Math.min(260, popupWidth),
        maxHeight: Math.max(240, Math.min(390, mapSize.y - 48)),
        offset: L.point(horizontalOffset, 0),
        autoPan: true,
        autoPanPadding: [30, 30],
        keepInView: true,
      }).setLatLng(location.coordinates).setContent(popupContent).openOn(map)
      const centerPopupOnMarker = () => {
        if (!leafletPopup?._container) return
        const popupHeight = leafletPopup._container.offsetHeight
        leafletPopup.options.offset = L.point(horizontalOffset, popupHeight / 2 + 20)
        leafletPopup.update()
      }
      requestAnimationFrame(centerPopupOnMarker)
    }

    const target = L.latLng(location.coordinates)
    if (map.getZoom() < 15 || map.getCenter().distanceTo(target) > 1) map.once('moveend', openPopup)
    else openPopup()

    return () => {
      map.off('moveend', openPopup)
      if (leafletPopup && map.hasLayer(leafletPopup)) map.closePopup(leafletPopup)
    }
  }, [locations, selectedLocationId])

  return <div className="map-canvas" ref={containerRef} role="application" aria-label="Mapa interativo dos locais culturais e pontos de interesse de Rondonópolis" />
}

export default MapView
