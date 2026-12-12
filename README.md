# ecommerce-platform

Plataforma independente de comércio eletrônico multissegmento, para uma loja comercial e portfólio. A identidade é elegante e minimalista, com marca ainda a definir, idioma pt-BR e moeda BRL. A arquitetura é SEO-first e preparada para integrações futuras.

**Estado atual:** fase 0 concluída localmente; aplicações mínimas executáveis como protótipos, sem catálogo ou dados comerciais reais. Nenhum remoto ou serviço externo foi criado.

## Requisitos

- Node.js 24 LTS
- Corepack habilitado e pnpm 12.29.0 (`corepack enable` se necessário)
- Docker Desktop com Docker Compose

No Windows PowerShell, use `corepack pnpm` ou `pnpm.cmd` caso a política de execução bloqueie `pnpm.ps1`.

## Início rápido (PowerShell)

```powershell
Copy-Item .env.example .env
corepack pnpm install
corepack pnpm dev
```

A storefront fica em `http://localhost:3000`, o painel provisório em `http://localhost:3001` e a API em `http://localhost:4000/api/v1/health`.

Para iniciar o PostgreSQL local:

```powershell
docker compose up -d postgres
docker compose ps
```

O banco usa apenas valores locais de desenvolvimento em `.env.example`. Não publique essas configurações; troque os valores antes de qualquer ambiente compartilhado. O Prisma 7 está configurado sem modelo de negócio ou migration nesta fase.

## Verificações

```powershell
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm format:check
```

Os testes atualmente cobrem somente a resposta health e a criação do módulo base da API. `test:e2e` da API é um comando separado.

## Estrutura

- `apps/storefront`: Next.js App Router, conteúdo provisório sem indexação.
- `apps/admin`: Next.js, protótipo administrativo local; ainda sem autenticação.
- `apps/api`: NestJS, endpoint `/api/v1/health`.
- `prisma`: configuração do Prisma 7 e schema PostgreSQL vazio de domínio.
- `compose.yaml`: PostgreSQL com volume e healthcheck.
- `.github/workflows/ci.yml`: lint, tipos, testes e build em pushes/PRs.
- `docs/`: PRD, arquitetura, contexto, decisões, status e roadmap do projeto.

## Documentação

Consulte `AGENTS.md` e `docs/` antes de implementar. O roadmap permanece incremental; checkout, pagamento, ERP, autenticação completa, catálogo e deploy estão fora da fase 0.

## Referência funcional

https://adorattab.com.br/ — referência de funcionalidades, não fonte de código, imagens, textos ou identidade. Dados da empresa, domínio, catálogo real, regras fiscais/comerciais e provedores seguem pendentes.
