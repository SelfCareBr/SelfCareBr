# api-core

<p style="text-align: center;"><img src="https://avatars.githubusercontent.com/u/104653022?s=400&u=5102762a2495ea2a49c87d1b13e0d95e0ade7337&v=4" width="450"></p>

## Resumo

- [Configurar para desenvolvimento](#configurar-para-desenvolvimento)
- [Rodar os testes](#rodar-os-testes)
- [Levantar servidor de desenvolvimento](#levantar-servidor-de-desenvolvimento)
- [Construir e executar em produção](#construir-e-executar-em-produção)
- [Swagger](#swagger)
- [BullMQ Admin](#bullmq-admin)
- [Deploy na Digital Ocean](README.deploy-do.md)
- [Configuração do CloudFront CDN](README.deploy-cloudfront.md)
- [Configuração do Google Storage S3](README.deploy-s3.md)

## Configurar para desenvolvimento

- Instale dependências na raiz: `yarn`
- Instale hooks: `yarn prepare` e (Linux/macOS) `chmod +x .husky/*`

### Variáveis de ambiente

- Dentro da raiz do repositório
- Copie o arquivo `.env.example` e renomeie a cópia para `.env` e preencha.

### Banco de dados e Redis

- Verifique se o docker está instalado e rodando

- Opção 1 (recomendada): `docker compose up -d` (usa `compose.yml` da raiz)
- Opção 2 (manual):

  - Levantar um container docker com o postgres: `sudo docker run -d --name postgres --restart unless-stopped -e POSTGRES_PASSWORD=docker -e POSTGRES_USER=postgres -e POSTGRES_DB=self-care-api-core-development -p 5432:5432 postgres`.

  - Levantar um container docker com redis: `docker run --name redis -p 6379:6379 --restart unless-stopped -d -t redis:alpine --requirepass "<password>"`.

  - Crie um banco de dados no postgres chamado `self-care-api-core-development`

  - Após isso, rode `yarn nx prisma:migrate api-core` para rodar as migrations

  - E então `yarn nx prisma:seed api-core` para rodar as seeds

### Migrations e seeds

- Rodar migrations + seeds: `yarn nx prisma:reset backend-shared-database`
- Apenas migrations: `yarn nx prisma:migrate backend-shared-database`
- Apenas gerar client: `yarn nx prisma:generate backend-shared-database`

## Rodar os testes

- Unitários (quando aplicável): `yarn nx test api-core`
- Integração (Jest): `yarn nx test:integration api-core`
- Rodar teste específico (por arquivo): `yarn nx test api-core --testFile=path/para/arquivo.spec.ts`
- Rodar teste específico (por nome): `yarn nx test api-core --testNamePattern="nome do teste"`

## Levantar servidor de desenvolvimento

- `yarn nx serve api-core` (porta definida por `API_PORT`, padrão 8080) disponível em `http://localhost:8080`
- Swagger disponível em `/api-docs`

## Construir e executar em produção

- Build: `yarn nx build api-core --configuration=production`
- Entre em `dist/apps/api-core/api` (outputPath do build)
- Instale dependências geradas: `yarn`
- Gere Prisma Client: `npx prisma generate`
- Executar: `node main.js` (ou arquivo de entrada gerado pelo esbuild)

## Rodar newrelic em produção

- `node -r newrelic main.js`

- Acesse a plataforma com usuário e senha através do link `https://one.newrelic.com`

## Acessar interface administrativa das filas

- Acesse `localhost:3333/api/v1/admins/queues/login` ou `self-care.app.br/api/v1/admins/queues/login` de acordo com o ambiente desejado.

- Fazer login usando credenciais de usuário.

## Swagger

- Local: `http://localhost:8080/api-docs`

## Deploy na Digital Ocean
