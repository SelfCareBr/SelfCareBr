import { appConfig } from '@backend/shared/config'
import * as fs from 'fs'
import * as path from 'path'

export function cleanTmpHelper() {
  const tmpDir = appConfig.storage.folders.tmpFolder

  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true })
  }

  fs.readdir(tmpDir, (err, files) => {
    if (err) throw err
    for (const file of files) {
      if (file !== 'sample-image.jpeg' && file !== 'sample-document.pdf') {
        fs.unlink(path.join(tmpDir, file), (_err) => {
          // Não implementado de forma intencional
        })
      }
    }
  })
}
