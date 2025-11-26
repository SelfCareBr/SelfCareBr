# seeds

## Resumo

- [Executar seeds em desenvolvimento](#executar-seeds-em-desenvolvimento)
- [Executar seeds de produção](#executar-seeds-de-produção)

## Executar seeds em desenvolvimento

- Certifique-se que o `.env` na raiz está configurado e o Postgres/Redis estão rodando
- Comandos:
  - `yarn nx run:development seeds`

## Executar seeds de produção

- `yarn nx run:production seeds`

> Observação: As seeds usam o schema Prisma definido em `libs/backend/shared/database/src/prisma/schema.prisma`.
