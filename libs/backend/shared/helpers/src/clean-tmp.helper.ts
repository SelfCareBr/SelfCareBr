import { appConfig } from '@backend/shared/config'
import * as fs from 'fs'
import * as path from 'path'

export function cleanTmpHelper() {
  fs.readdir(appConfig.storage.folders.tmpFolder, (err, files) => {
    if (err) throw err
    for (const file of files) {
      if (file !== 'sample-image.jpeg' && file !== 'sample-document.pdf') {
        fs.unlink(path.join(appConfig.storage.folders.tmpFolder, file), (_err) => {
          // Não implementado de forma intencional
        })
      }
    }
  })
}
