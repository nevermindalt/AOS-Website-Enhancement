// Vérifie que chaque texte passé à t('…') / sub= / eyebrow= a une traduction EN, PT et ES.
// Usage : npm run check:i18n
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const dicts = Object.fromEntries(['en', 'pt', 'es'].map((l) => [l, JSON.parse(readFileSync(`src/i18n/${l}.json`, 'utf8'))]))
const norm = (s) => s.replace(/\s+/g, ' ').trim()
const files = []
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.jsx?$/.test(f) && files.push(p) })
walk('src')
const re = /\bt\(\s*(['"`])((?:\\.|(?!\1).)*)\1\s*\)|(?:eyebrow|sub|text|kicker|title|label)="([^"]+)"|<Button[^>]*>([^<{]+)<\/Button>/g
const missing = new Map()
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(re)) {
    const raw = m[2] ?? m[3] ?? m[4]
    if (!raw || /^[\s\d+.,:%&/–-]*$/.test(raw)) continue
    const key = norm(raw.replace(/\\'/g, "'"))
    for (const l of Object.keys(dicts)) if (!dicts[l][key]) { (missing.get(key) || missing.set(key, new Set()).get(key)).add(l + ' @ ' + f) }
  }
}
if (!missing.size) console.log('✔ Toutes les traductions sont présentes.')
else { console.log(`✖ ${missing.size} texte(s) sans traduction :`); for (const [k, v] of missing) console.log(' -', k.slice(0, 90), '→', [...v].map((x) => x.split(' @ ')[0]).join(','), '(' + [...v][0].split(' @ ')[1] + ')') }
