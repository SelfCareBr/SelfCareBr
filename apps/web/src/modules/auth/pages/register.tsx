import { useState } from 'react'

import { authService } from '@/modules/shared/services/authService'

export default function RegisterPage() {
  const [name, setName] = useState(''),
    [email, setEmail] = useState(''),
    [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false),
    [message, setMessage] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await authService.register({ name, email, password })
      setMessage(`Usuário criado: ${res.id}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, padding: 16, maxWidth: 360 }}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" />

      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" />

      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="Senha"
      />

      <button disabled={loading} type="submit">
        {loading ? 'Enviando...' : 'Registrar'}
      </button>

      {message && <p>{message}</p>}
    </form>
  )
}
