import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { safeExternalUrl, safePhoneNumber } from '../src/utils/safeExternalUrl.js'
import { normalizeCachedPoint, toLocation } from '../src/hooks/useOverpassPoints.js'
import iconData from '../src/utils/locationIconData.json' with { type: 'json' }

const projectRoot = process.cwd()
const gitignore = await readFile(path.join(projectRoot, '.gitignore'), 'utf8')
assert.match(gitignore, /^\.env$/m, 'Arquivos .env devem ser ignorados pelo Git')
assert.match(gitignore, /^\.env\.\*$/m, 'Variações de arquivos .env devem ser ignoradas pelo Git')
assert.match(gitignore, /^\.vercel$/m, 'Configuração local da Vercel deve ser ignorada pelo Git')
const forbiddenUrls = [
  'javascript:alert(1)',
  'data:text/html,<script>alert(1)</script>',
  'vbscript:msgbox(1)',
  'file:///etc/passwd',
  'ftp://example.com/file',
  'https://user:password@example.com',
  `https://example.com/${String.fromCharCode(10)}javascript:alert(1)`,
  `https://${'a'.repeat(2050)}.example`,
]

for (const url of forbiddenUrls) assert.equal(safeExternalUrl(url), '', `URL insegura aceita: ${url.slice(0, 40)}`)
assert.equal(safeExternalUrl('https://example.org/contato'), 'https://example.org/contato')
assert.equal(safeExternalUrl('example.org/contato'), 'https://example.org/contato')
assert.equal(safePhoneNumber('+55 (66) 99999-9999'), '+55 (66) 99999-9999')
assert.equal(safePhoneNumber('javascript:alert(1)'), '')

const hostilePoint = toLocation({
  type: 'node',
  id: 1001,
  lat: -16.49,
  lon: -54.62,
  tags: {
    name: '<img src=x onerror=alert(1)>',
    amenity: 'restaurant',
    website: 'javascript:alert(1)',
    phone: 'javascript:alert(1)',
  },
})
assert.equal(hostilePoint.name, '<img src=x onerror=alert(1)>')
assert.equal(hostilePoint.website, '')
assert.equal(hostilePoint.phone, '')
assert.equal(hostilePoint.osmUrl, 'https://www.openstreetmap.org/node/1001')
assert.equal(toLocation({ type: 'node', id: 1002, lat: 0, lon: 0, tags: { name: 'Fora de Rondonópolis' } }), null)
assert.equal(toLocation({ type: 'script', id: 1003, lat: -16.49, lon: -54.62, tags: { name: 'Tipo inválido' } }), null)

const hostileCacheEntry = normalizeCachedPoint({
  id: 'osm-way-1004',
  name: '<svg onload=alert(1)>',
  category: 'Restaurantes',
  coordinates: [-16.49, -54.62],
  website: 'data:text/html,attack',
  phone: 'javascript:alert(1)',
  osmUrl: 'javascript:alert(1)',
  sources: [{ url: 'javascript:alert(1)' }],
})
assert.equal(hostileCacheEntry.website, '')
assert.equal(hostileCacheEntry.phone, '')
assert.equal(hostileCacheEntry.osmUrl, 'https://www.openstreetmap.org/way/1004')
assert.equal(hostileCacheEntry.sources[0].url, 'https://www.openstreetmap.org/way/1004')
assert.equal(normalizeCachedPoint({ ...hostileCacheEntry, id: 'javascript:alert(1)' }), null)

const allowedSvgTags = new Set(['path', 'circle', 'line', 'rect', 'polyline', 'polygon', 'ellipse'])
assert.ok(Object.keys(iconData).length >= 10, 'O conjunto de ícones está incompleto')
for (const [category, nodes] of Object.entries(iconData)) {
  assert.ok(Array.isArray(nodes), `Ícone inválido: ${category}`)
  for (const [tag, attributes] of nodes) {
    assert.ok(allowedSvgTags.has(tag), `Elemento SVG inesperado: ${tag}`)
    assert.ok(Object.values(attributes).every((value) => typeof value === 'string'), `Atributo inválido no ícone ${category}`)
  }
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await collectFiles(fullPath))
    else if (/\.(?:js|jsx|json|html)$/i.test(entry.name)) files.push(fullPath)
  }
  return files
}

const publicCodeFiles = [
  ...await collectFiles(path.join(projectRoot, 'src')),
  ...await collectFiles(path.join(projectRoot, 'dist')),
]
assert.ok(publicCodeFiles.some((file) => file.includes(`${path.sep}dist${path.sep}`)), 'Gere o site com npm run build antes desta checagem')
for (const file of publicCodeFiles) {
  const content = await readFile(file, 'utf8')
  const relativePath = path.relative(projectRoot, file)
  assert.doesNotMatch(content, /formsubmit\.co\/ajax|FORM_ENDPOINT/i, `Destino de envio público em ${relativePath}`)
  assert.doesNotMatch(content, /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i, `E-mail público no código em ${relativePath}`)
  assert.doesNotMatch(content, /mailto:/i, `Link de e-mail público em ${relativePath}`)
  if (relativePath.startsWith(`src${path.sep}`)) assert.doesNotMatch(content, /dangerouslySetInnerHTML/i, `HTML não confiável em ${relativePath}`)
}

const vercelConfig = JSON.parse(await readFile(path.join(projectRoot, 'vercel.json'), 'utf8'))
assert.equal(vercelConfig.outputDirectory, 'dist', 'A saída de produção da Vercel deve apontar para dist')
const securityHeaders = vercelConfig.headers
  .find(({ source }) => source === '/(.*)')?.headers ?? []
const headerMap = new Map(securityHeaders.map(({ key, value }) => [key.toLowerCase(), value]))
const contentSecurityPolicy = headerMap.get('content-security-policy') ?? ''
assert.match(contentSecurityPolicy, /default-src 'self'/)
assert.match(contentSecurityPolicy, /script-src 'self'/)
assert.match(contentSecurityPolicy, /frame-ancestors 'none'/)
assert.match(contentSecurityPolicy, /connect-src 'self' https:\/\/ovp\.dresel\.systems/)
assert.equal(headerMap.get('x-content-type-options'), 'nosniff')
assert.equal(headerMap.get('x-frame-options'), 'DENY')
assert.equal(headerMap.get('referrer-policy'), 'strict-origin-when-cross-origin')

console.log('Checagens locais aprovadas: URLs, telefones, OSM malicioso, cache, SVG, bundle e cabeçalhos.')
