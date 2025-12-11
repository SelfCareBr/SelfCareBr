import { SlideOver } from '@frontend/web/ui'

import { useLoggedPsychologist } from '@/modules/psychologists/hooks/use-logged-psychologist'
import { useUpdatePsychologist } from '@/modules/psychologists/hooks/use-update-psychologist'

import {
  PsychologistProfileForm,
  PsychologistProfileFormOutput,
} from '../psychologist-profile-form/psychologist-profile-form'

type UpdatePsychologistProfileSlideOverProps = {
  isOpen: boolean
  onClose: () => void
}

export function UpdatePsychologistProfileSlideOver({
  isOpen,
  onClose,
}: UpdatePsychologistProfileSlideOverProps) {
  const { psychologist } = useLoggedPsychologist()
  const { updatePsychologist, isLoading } = useUpdatePsychologist()

  const handleSubmit = async (data: PsychologistProfileFormOutput) => {
    if (!psychologist) return

    const phoneDigits = data.phone.replace(/\D/g, '')
    const phoneWithCountry = phoneDigits.startsWith('55') ? phoneDigits : `55${phoneDigits}`

    try {
      await updatePsychologist({
        ...data,
        phone: phoneWithCountry,
        psychologistId: psychologist.id,
      })
      onClose()
    } catch {}
  }

  const phone =
    psychologist?.phone?.length === 13 ? psychologist.phone.slice(2) : (psychologist?.phone ?? '')

  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Editar perfil">
      <PsychologistProfileForm
        isLoading={isLoading}
        onClose={onClose}
        onSubmit={handleSubmit}
        submitTitle="Salvar alterações"
        values={{
          name: psychologist?.name ?? '',
          crp: psychologist?.crp ?? '',
          phone,
          email: psychologist?.email ?? '',
          bio: psychologist?.bio ?? '',
          specialties: psychologist?.specialties ?? [],
          pricePerSession: psychologist ? psychologist.pricePerSession : undefined,
        }}
      />
    </SlideOver>
  )
}
