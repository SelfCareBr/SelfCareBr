const fs = require('fs')
const path = require('path')

const basePath = path.resolve(__dirname, '../../assets/locales')
const en = JSON.parse(fs.readFileSync(path.join(basePath, 'en.json'), 'utf8'))
const pt = JSON.parse(fs.readFileSync(path.join(basePath, 'pt.json'), 'utf8'))

function getKeys(obj, prefix = '') {
  return Object.keys(obj).flatMap((key) => {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      return getKeys(obj[key], fullKey)
    }
    return fullKey
  })
}

const enKeys = getKeys(en)
const ptKeys = getKeys(pt)

const missingInPt = enKeys.filter((key) => !ptKeys.includes(key))
const missingInEn = ptKeys.filter((key) => !enKeys.includes(key))

if (missingInPt.length || missingInEn.length) {
  console.error('❌ Language JSON structure mismatch:')
  if (missingInPt.length) {
    console.error(`- Missing in pt.json:\n  ${missingInPt.join('\n  ')}`)
  }
  if (missingInEn.length) {
    console.error(`- Missing in en.json:\n  ${missingInEn.join('\n  ')}`)
  }
  process.exit(1)
} else {
  console.log('✅ Language JSON structures match.')
}
