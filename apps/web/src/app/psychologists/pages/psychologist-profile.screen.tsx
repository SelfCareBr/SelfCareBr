import { useParams } from 'react-router-dom'

export function PsychologistProfileScreen() {
  const { psychologistId } = useParams()

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-6">
      <div className="px-6">
        <section className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-stroke bg-white text-center text-text-light shadow-sm">
          <p className="text-lg font-semibold text-title">Perfil do psicólogo</p>
          <p className="mt-2 text-sm">
            Em breve você verá detalhes, agenda e marcação de consulta.
          </p>
          <p className="mt-3 text-xs text-text">ID: {psychologistId}</p>
        </section>
      </div>
    </main>
  )
}
