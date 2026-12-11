function hasControlCharacters(value) {
  return Array.from(value).some((character) => {
    const code = character.charCodeAt(0)
    return code < 32 || code === 127
  })
}

export function safeExternalUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) return ''
  const input = value.trim()
  if (!input || hasControlCharacters(input)) return ''

  const hasProtocol = /^[a-z][a-z\d+.-]*:/i.test(input)
  if (hasProtocol && !/^https?:\/\//i.test(input)) return ''

  try {
    const url = new URL(hasProtocol ? input : `https://${input}`)
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) return ''
    return url.href
  } catch {
    return ''
  }
}

export function safePhoneNumber(value) {
  if (typeof value !== 'string') return ''
  const phone = value.trim().slice(0, 40)
  return /^[+\d().\s-]{5,40}$/.test(phone) ? phone : ''
}
