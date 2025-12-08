export async function getStringHashHex(value: string) {
  const encoder = new TextEncoder()

  // Prefer WebCrypto when disponível (https/localhost). Em contextos inseguros (IP http),
  // crypto.subtle não existe; usa fallback simples para evitar quebra.
  if (typeof crypto !== 'undefined' && crypto.subtle?.digest) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(value))
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
    return hashHex
  }

  // Fallback DJB2
  let hash = 5381
  const data = encoder.encode(value)
  for (let i = 0; i < data.length; i += 1) {
    hash = (hash * 33) ^ data[i]
  }
  const fallbackHex = (hash >>> 0).toString(16).padStart(8, '0')
  return fallbackHex
}
