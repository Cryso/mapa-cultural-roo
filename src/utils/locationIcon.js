import iconData from './locationIconData.json'

function iconKey(category = '') {
  const normalized = String(category).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
  if (normalized.includes('aeroporto') || normalized.includes('aerodromo')) return 'plane'
  if (normalized.includes('restaurante')) return 'restaurant'
  if (normalized.includes('cafe')) return 'coffee'
  if (normalized.includes('lanchonete')) return 'sandwich'
  if (normalized.includes('bar')) return 'beer'
  if (normalized.includes('sorveteria')) return 'icecream'
  if (normalized.includes('shopping')) return 'shopping'
  if (normalized.includes('parque') || normalized.includes('jardim') || normalized.includes('horto') || normalized.includes('praca')) return 'trees'
  if (normalized.includes('feira') || normalized.includes('mercado')) return 'store'
  if (normalized.includes('transporte') || normalized.includes('terminal') || normalized.includes('onibus')) return 'bus'
  if (normalized.includes('hospedagem') || normalized.includes('hotel')) return 'hotel'
  if (normalized.includes('museu') || normalized.includes('patrimonio') || normalized.includes('casario')) return 'landmark'
  if (normalized.includes('igreja') || normalized.includes('templo') || normalized.includes('religiosa')) return 'church'
  if (normalized.includes('cultural') || normalized.includes('teatro') || normalized.includes('galeria')) return 'theater'
  if (normalized.includes('mirante')) return 'eye'
  if (normalized.includes('atracao') || normalized.includes('evento') || normalized.includes('exposicao')) return 'ticket'
  if (normalized.includes('prefeitura') || normalized.includes('edificio')) return 'building'
  if (normalized.includes('gastronomia') || normalized.includes('comida')) return 'coffee'
  return 'pin'
}

export function getLocationIconNode(category) {
  return iconData[iconKey(category)]
}
