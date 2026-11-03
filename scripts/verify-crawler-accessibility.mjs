import fs from 'fs'
import path from 'path'

function extractText(html) {
  let clean = html.replace(/<head[\s\S]*?<\/head>/i, '')
  clean = clean.replace(/<script[\s\S]*?<\/script>/gi, '')
  clean = clean.replace(/<style[\s\S]*?<\/style>/gi, '')
  clean = clean.replace(/<svg[\s\S]*?<\/svg>/gi, '')
  clean = clean.replace(/<[^>]+>/g, ' ')
  clean = clean.replace(/&amp;/g, '&')
  clean = clean.replace(/&gt;/g, '>')
  clean = clean.replace(/&lt;/g, '<')
  clean = clean.replace(/&quot;/g, '"')
  clean = clean.replace(/&#39;/g, "'")
  clean = clean.replace(/\s+/g, ' ').trim()
  return clean
}

const routes = [
  { name: 'Homepage (/)', file: 'dist/index.html', keyPhrase: 'ORCHESTRATING BRAND GROWTH' },
  { name: 'Atelier Estates (/work/atelier-estates)', file: 'dist/work/atelier-estates/index.html', keyPhrase: 'Atelier Estates' },
  { name: 'Aurelis Dental (/work/arulis-dental-clinic)', file: 'dist/work/arulis-dental-clinic/index.html', keyPhrase: 'Aurelis Dental' },
  { name: 'Maison de Sucre (/work/maison-de-sucre)', file: 'dist/work/maison-de-sucre/index.html', keyPhrase: 'Maison de Sucre' },
  { name: 'AUREX (/work/aurex-performance-club)', file: 'dist/work/aurex-performance-club/index.html', keyPhrase: 'AUREX' },
  { name: 'Drop Cult (/work/drop-cult)', file: 'dist/work/drop-cult/index.html', keyPhrase: 'Drop Cult' },
  { name: 'Web Design (/services/web-design-development)', file: 'dist/services/web-design-development/index.html', keyPhrase: 'Web Design' },
  { name: 'Brand Identity (/services/brand-identity-design)', file: 'dist/services/brand-identity-design/index.html', keyPhrase: 'Brand Identity' }
]

console.log('======================================================')
console.log('AI CRAWLER RAW HTML TEXT ACCESSIBILITY AUDIT')
console.log('======================================================\n')

for (const r of routes) {
  const content = fs.readFileSync(r.file, 'utf8')
  const text = extractText(content)
  const hasKey = text.includes(r.keyPhrase)
  console.log(`Page: ${r.name}`)
  console.log(`  - Raw Text Length: ${text.length.toLocaleString()} characters`)
  console.log(`  - Key Phrase "${r.keyPhrase}": ${hasKey ? '✓ Found' : '✗ Missing'}`)
  console.log(`  - Sample: "${text.slice(0, 140)}..."\n`)
  if (!hasKey || text.length < 500) {
    throw new Error(`Failed text accessibility check for ${r.name}`)
  }
}

console.log('======================================================')
console.log('ALL ROUTES DELIVER 100% CRAWLER-ACCESSIBLE TEXT')
console.log('======================================================')
