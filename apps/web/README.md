# web

## Resumo

- [Configurar para desenvolvimento](#configurar-para-desenvolvimento)
- [Rodar em desenvolvimento](#rodar-em-desenvolvimento)
- [Testes e Lint](#testes-e-lint)
- [Build e Preview](#build-e-preview)

## Configurar para desenvolvimento

- Instale dependências na raiz do monorepo: `yarn`
- Copie `.env.example` para `.env` na raiz, se necessário para URLs da API

## Rodar em desenvolvimento

- `yarn nx serve web` (Vite dev server com HMR)
- URL padrão: `http://localhost:5173`

## Testes e Lint

- Testes (Vitest): `yarn nx test web`
- Lint: `yarn nx lint web`

## Build e Preview

- Build: `yarn nx build web`
- Preview: `yarn nx preview web`
