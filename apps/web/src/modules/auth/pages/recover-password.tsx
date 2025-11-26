import { useState } from 'react'

export default function RecoverPasswordPage() {
  const [email, setEmail] = useState(''),
    [sent, setSent] = useState(false)
  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, padding: 16, maxWidth: 360 }}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" />

      <button type="submit">Recuperar senha</button>

      {sent && <p>Se o e-mail existir, enviaremos instruções.</p>}
    </form>
  )
}
