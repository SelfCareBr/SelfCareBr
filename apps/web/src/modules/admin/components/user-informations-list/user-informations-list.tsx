import { AvatarComponent, EntityField } from '@frontend/web/ui'

export function UserInformationsList() {
  return (
    <div className="flex w-full">
      <div className="flex w-full flex-col">
        <div>
          <EntityField label="Foto">
            <AvatarComponent
              src="https://static.ndmais.com.br/2023/05/jurista-ives-gandra-martins.jpg"
              name="Jurista"
              size="xlarge"
            />
          </EntityField>

          <EntityField label="Nome">Lorem Ipsum</EntityField>

          <EntityField label="CPF">000.000.000-00</EntityField>

          <EntityField label="Data de Nascimento">00/00/0000</EntityField>

          <EntityField label="Telefone">+55 (00) 00000-0000</EntityField>

          <EntityField label="email">lorem@lorem.com</EntityField>

          <EntityField label="Senha">**************</EntityField>
        </div>
      </div>
    </div>
  )
}
