import { useCallback, useEffect, useRef, useState } from 'react'
import { safeExternalUrl, safePhoneNumber } from '../utils/safeExternalUrl.js'

const ENDPOINT = 'https://ovp.dresel.systems/api-sa/interpreter'
const CACHE_KEY = 'mapa-cultural-roo:overpass:v3'
const CACHE_TTL = 6 * 60 * 60 * 1000
const MAX_POINTS = 2000
const MAX_RESPONSE_LENGTH = 5_000_000
const CITY_BOUNDS = { minLat: -16.8, maxLat: -16.2, minLon: -55.1, maxLon: -54.3 }

function cleanText(value, maxLength = 180) {
  if (typeof value !== 'string') return ''
  return Array.from(value, (character) => {
    const code = character.charCodeAt(0)
    return code < 32 || code === 127 ? ' ' : character
  }).join('').trim().slice(0, maxLength)
}

function validCoordinates(lat, lon) {
  return Number.isFinite(lat) && Number.isFinite(lon)
    && lat >= CITY_BOUNDS.minLat && lat <= CITY_BOUNDS.maxLat
    && lon >= CITY_BOUNDS.minLon && lon <= CITY_BOUNDS.maxLon
}

export function normalizeCachedPoint(point) {
  if (!point || typeof point !== 'object') return null
  const idMatch = typeof point.id === 'string' && point.id.match(/^osm-(node|way|relation)-([1-9]\d*)$/)
  const name = cleanText(point.name, 120)
  const category = cleanText(point.category, 60)
  const lat = Number(point.coordinates?.[0])
  const lon = Number(point.coordinates?.[1])
  if (!idMatch || !name || !category || !validCoordinates(lat, lon)) return null

  const mapUrl = `https://www.openstreetmap.org/${idMatch[1]}/${idMatch[2]}`
  return {
    id: point.id,
    name,
    category,
    address: cleanText(point.address, 220) || 'Rondonópolis - MT (endereço não informado no OpenStreetMap)',
    description: cleanText(point.description, 600),
    recommendation: cleanText(point.recommendation, 400),
    scheduleNote: cleanText(point.scheduleNote, 200),
    phone: safePhoneNumber(point.phone),
    website: safeExternalUrl(point.website),
    coordinates: [lat, lon],
    coordinateNote: 'Coordenada e classificação importadas do OpenStreetMap; podem ser corrigidas pela comunidade e não foram verificadas presencialmente pelo projeto.',
    isPointOfInterest: true,
    isOsm: true,
    osmUrl: mapUrl,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, Rondonópolis - MT`)}`,
    sources: [{ label: 'Ficha do local no OpenStreetMap', url: mapUrl }],
  }
}

function readCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
    if (!Number.isFinite(cache?.savedAt) || cache.savedAt <= 0 || cache.savedAt > Date.now() + 5 * 60_000 || !Array.isArray(cache.points)) return null
    return {
      savedAt: cache.savedAt,
      dataTimestamp: cleanText(cache.dataTimestamp, 80),
      points: cache.points.slice(0, MAX_POINTS).map(normalizeCachedPoint).filter(Boolean),
    }
  } catch {
    return null
  }
}

function categoryFor(tags) {
  if (tags.amenity === 'restaurant') return 'Restaurantes'
  if (tags.amenity === 'cafe') return 'Cafés'
  if (tags.amenity === 'fast_food') return 'Lanchonetes'
  if (tags.amenity === 'bar') return 'Bares'
  if (tags.amenity === 'ice_cream') return 'Sorveterias'
  if (tags.amenity === 'marketplace') return 'Feiras e mercados'
  if (tags.amenity === 'bus_station') return 'Transporte'
  if (tags.leisure === 'park' || tags.leisure === 'garden') return 'Parques e jardins'
  if (tags.shop === 'mall') return 'Shopping'
  if (tags.aeroway === 'aerodrome' || tags.aeroway === 'terminal') return 'Aeroportos'
  if (tags.tourism === 'museum') return 'Museus'
  if (tags.tourism === 'gallery') return 'Galerias'
  if (tags.tourism === 'hotel') return 'Hospedagem'
  if (tags.tourism === 'viewpoint') return 'Mirantes'
  return 'Atrações'
}

function recommendationFor(tags, category) {
  if (tags.amenity === 'restaurant' || tags.amenity === 'fast_food' || tags.amenity === 'cafe' || tags.amenity === 'bar' || tags.amenity === 'ice_cream') {
    const cuisineName = cleanText(tags.cuisine, 80).replaceAll('_', ' ')
    const cuisine = cuisineName ? ` A ficha informa o tipo de cozinha/sabor “${cuisineName}”.` : ''
    return `${category}: confira cardápio, horários e formas de atendimento com o estabelecimento antes da visita.${cuisine}`
  }
  if (tags.leisure === 'park' || tags.leisure === 'garden') return 'Área verde cadastrada como parque ou jardim. Confirme regras de acesso, horário e estrutura no local.'
  if (tags.shop === 'mall') return 'Centro comercial cadastrado no mapa. Consulte lojas, serviços e horários diretamente com o shopping.'
  if (tags.aeroway === 'aerodrome' || tags.aeroway === 'terminal') return 'Cadastro de aeródromo/terminal. Consulte a administração antes de ir; áreas operacionais podem ter acesso restrito.'
  if (tags.amenity === 'bus_station') return 'Terminal ou estação de transporte. Confirme linhas, horários e operação com a empresa responsável.'
  if (tags.amenity === 'marketplace') return 'Feira ou mercado cadastrado no mapa. Verifique dias e horários de funcionamento antes de se deslocar.'
  if (tags.tourism === 'museum' || tags.tourism === 'gallery') return 'Espaço cultural cadastrado no mapa. Confira programação, exposições, horários e condições de visita antes de ir.'
  if (tags.tourism === 'hotel') return 'Hospedagem cadastrada no mapa. Consulte disponibilidade, serviços, tarifas e contato diretamente com o estabelecimento.'
  if (tags.tourism === 'viewpoint') return 'Mirante cadastrado no mapa. Verifique acesso, condições do caminho e regras de visita antes de ir.'
  if (tags.tourism === 'attraction') return 'Atração turística cadastrada no mapa. Consulte a ficha de origem e confirme acesso e funcionamento antes da visita.'
  return `Consulte a ficha do OpenStreetMap para os detalhes cadastrados de ${category.toLocaleLowerCase('pt-BR')} e confirme as condições de visita.`
}

export function toLocation(element) {
  if (!element || typeof element !== 'object' || !['node', 'way', 'relation'].includes(element.type) || !Number.isSafeInteger(element.id) || element.id < 1) return null
  const tags = element.tags && typeof element.tags === 'object' && !Array.isArray(element.tags) ? element.tags : {}
  const name = cleanText(tags.name || tags['name:pt'] || tags['official_name'], 120)
  const lat = element.lat ?? element.center?.lat
  const lon = element.lon ?? element.center?.lon
  if (!name || !validCoordinates(lat, lon)) return null

  const addressParts = [tags['addr:street'], tags['addr:housenumber'], tags['addr:suburb'] || tags['addr:neighbourhood']].map((part) => cleanText(part, 80)).filter(Boolean)
  const address = addressParts.length
    ? `${addressParts.join(', ')}, Rondonópolis - MT`.slice(0, 220)
    : [cleanText(tags['addr:place'], 120), cleanText(tags['addr:city'], 80) || 'Rondonópolis - MT'].filter(Boolean).join(', ')
  const mapUrl = `https://www.openstreetmap.org/${element.type}/${element.id}`
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, Rondonópolis - MT`)}`
  const category = categoryFor(tags)
  return {
    id: `osm-${element.type}-${element.id}`,
    name,
    category,
    address: address || 'Rondonópolis - MT (endereço não informado no OpenStreetMap)',
    description: `A ficha colaborativa do OpenStreetMap identifica “${name}” como ${category.toLocaleLowerCase('pt-BR')} em ${address || 'Rondonópolis - MT'}. Os dados refletem o cadastro comunitário e não foram verificados presencialmente pelo projeto.`,
    recommendation: recommendationFor(tags, category),
    scheduleNote: tags.opening_hours ? `Horário informado no OpenStreetMap: ${cleanText(tags.opening_hours, 120)}. Confirme antes da visita.` : '',
    phone: safePhoneNumber(tags.phone || tags['contact:phone']),
    website: safeExternalUrl(tags.website || tags['contact:website']),
    coordinates: [lat, lon],
    coordinateNote: 'Coordenada e classificação importadas do OpenStreetMap; podem ser corrigidas pela comunidade e não foram verificadas presencialmente pelo projeto.',
    isPointOfInterest: true,
    isOsm: true,
    osmUrl: mapUrl,
    googleMapsUrl,
    sources: [{ label: 'Ficha do local no OpenStreetMap', url: mapUrl }],
  }
}

function normalizeName(name) {
  return cleanText(name, 120).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, ' ').trim()
}

function buildQuery() {
  return '[out:json][timeout:35];area["name"="Rondonópolis"]["boundary"="administrative"]["admin_level"="8"]->.city;(nwr["amenity"~"^(restaurant|cafe|fast_food|bar|ice_cream|marketplace|bus_station)$"](area.city);nwr["leisure"~"^(park|garden)$"](area.city);nwr["shop"="mall"](area.city);nwr["aeroway"~"^(aerodrome|terminal)$"](area.city);nwr["tourism"~"^(attraction|museum|gallery|viewpoint|hotel)$"](area.city););out center tags;'
}

export function useOverpassPoints(enabled) {
  const [cache, setCache] = useState(readCache)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const lastAttemptRef = useRef(0)

  const refresh = useCallback(async (force = false) => {
    if (!force && cache && Date.now() - cache.savedAt < CACHE_TTL) {
      return
    }
    if (Date.now() - lastAttemptRef.current < 30_000) {
      setError('A consulta foi limitada para respeitar o serviço público. Aguarde 30 segundos antes de tentar novamente.')
      return
    }
    lastAttemptRef.current = Date.now()
    setStatus('loading')
    setError('')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 45_000)
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: new URLSearchParams({ data: buildQuery() }),
        signal: controller.signal,
      })
      if (!response.ok) {
        if (response.status === 429 || response.status === 406) lastAttemptRef.current = Date.now()
        throw new Error(response.status === 429 || response.status === 406
          ? 'O serviço público está ocupado ou limitou consultas. Aguarde alguns minutos e tente novamente.'
          : `O OpenStreetMap respondeu com erro (${response.status}).`)
      }
      const contentLength = Number(response.headers.get('content-length') || 0)
      if (contentLength > MAX_RESPONSE_LENGTH) throw new Error('A resposta do OpenStreetMap ultrapassou o limite de tamanho aceito.')
      if (!response.headers.get('content-type')?.includes('json')) throw new Error('A instância Overpass respondeu em formato inesperado. Tente novamente mais tarde.')
      const responseText = await response.text()
      if (responseText.length > MAX_RESPONSE_LENGTH) throw new Error('A resposta do OpenStreetMap ultrapassou o limite de tamanho aceito.')
      const payload = JSON.parse(responseText)
      if (!payload || !Array.isArray(payload.elements)) throw new Error('A resposta do OpenStreetMap não tem o formato esperado.')
      const points = payload.elements.slice(0, MAX_POINTS).map(toLocation).filter(Boolean)
      const result = { points, savedAt: Date.now(), dataTimestamp: cleanText(payload.osm3s?.timestamp_osm_base, 80) }
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(result)) } catch {}
      setCache(result)
      setStatus('ready')
    } catch (fetchError) {
      setStatus(cache?.points?.length ? 'stale' : 'error')
      setError(fetchError.name === 'AbortError'
        ? 'A consulta demorou demais. Os dados em cache continuam disponíveis, se houver.'
        : fetchError.message || 'Não foi possível consultar o OpenStreetMap agora.')
    } finally {
      window.clearTimeout(timeout)
    }
  }, [cache])

  useEffect(() => {
    if (!enabled) return undefined
    const startRequest = window.setTimeout(() => { void refresh() }, 0)
    return () => window.clearTimeout(startRequest)
  }, [enabled, refresh])

  const points = cache?.points || []
  const visibleStatus = status === 'idle' && cache?.savedAt ? 'ready' : status
  return { points, status: visibleStatus, error, savedAt: cache?.savedAt || 0, dataTimestamp: cache?.dataTimestamp || '', retry: () => refresh(true) }
}

export function mergeInterestLocations(curated, osmPoints) {
  const knownNames = new Set(curated.map((location) => normalizeName(location.name)))
  const seen = new Set()
  return [...curated, ...osmPoints.filter((point) => {
    const normalized = normalizeName(point.name)
    if (knownNames.has(normalized) || seen.has(normalized)) return false
    seen.add(normalized)
    return true
  })]
}
