# SelfCare

<p style="text-align: center;"><img src="./assets/images/logo.svg" width="450"></p>

## Apps

- [api-core](./apps/api-core/README.md)
- [web](./apps/web/README.md)
- [mobile](./apps/mobile/README.md)
- [seeds](./apps/seeds/README.md)

## Padrão de Commit

- Adotamos [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/)

## Fluxo de trabalho

### Criar uma branch

- `git checkout next`
- `git pull origin next`
- `git checkout -b api/feat/nova-feature`

### Atualizar sua branch

- `git checkout next`
- `git pull origin next`
- `git checkout api/refactor/muda-algo`
- `git merge next api/refactor/muda-algo`
- [Resolver conflitos]

## Gerar diagrama de dependências

- Rode `nx graph` para visualizar dependências entre projetos do monorepo.

## Configuração do ambiente

- Node recomendado: `v20.10.0`
- Instale dependências: `yarn`
- Instale hooks: `yarn prepare` e (Linux/macOS) `chmod +x .husky/*`
- Crie um arquivo `.env` na raiz e preencha as variáveis (veja a seção de variáveis no `apps/api-core/README.md`)
- Suba Postgres e Redis com `docker compose up -d` (ou veja opções nos READMEs por app)
- Aplique migrations/seeds: `yarn nx prisma:reset backend-shared-database`

## Comandos úteis

- Testes (todos): `yarn nx run-many --target=test`
- Lint (todos): `yarn nx run-many --target=lint`
- Build (todos): `yarn nx run-many --target=build`
- Cobertura web: `yarn nx test web --coverage`

### Comandos frequentes

- Testar apenas um projeto backend (unit): `yarn nx test backend-modules`
- Testar value-objects (unit): `yarn nx test backend-shared-value-objects`
- Testar API (integração): `yarn nx test:integration api-core`
- Testar módulos (integração): `yarn nx test:integration backend-modules`
- Rodar lint: `yarn nx lint`
- Checar tipos: `yarn nx tsc`
- Build geral (exclui e2e): `yarn build --exclude='tag:e2e'`
- Reset DB + seeds: `yarn nx prisma:reset backend-shared-database`

### Rodar um teste específico

- Jest: `yarn nx test backend-modules --testFile=path/para/arquivo.spec.ts`
- Ou via pattern: `yarn nx test backend-modules --testNamePattern="nome do teste"`

## Rodar os apps

- API: `yarn nx serve api-core`
- Worker Message: `yarn nx serve worker-message`
- Worker Stripe Webhook: `yarn nx serve worker-stripe-webhook`
- Web: `yarn nx serve web`

## Links úteis

- Central de Administração(Ferramentas úteis para ADM, como BullMQ e Doc Swagger): `http://localhost:8080/api/v1/admins/login`
