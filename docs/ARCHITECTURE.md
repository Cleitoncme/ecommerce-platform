# Arquitetura técnica

## Organização proposta
```text
apps/storefront/   Next.js App Router, páginas públicas e conta
apps/admin/        Next.js, operações privadas
apps/api/          NestJS, API REST e domínio
packages/ui/       componentes compartilhados, quando necessários
packages/types/    contratos compartilháveis sem dependência de ORM
packages/config/   configurações comuns
packages/seo/      utilitários SEO, quando houver reutilização
 docs/             documentação versionada
```
Gerenciador proposto: pnpm workspaces; avaliar necessidade de Turborepo depois. Fixar versão do gerenciador e Node compatível; lockfile único. Next.js, Tailwind, shadcn/ui, NestJS, Prisma e PostgreSQL em versões estáveis e compatíveis verificadas no início. Redis somente com justificativa. Docker Compose para desenvolvimento, CI GitHub Actions. Não escolher hospedagem ainda.

## Fronteiras
Storefront e admin consomem a API versionada `/api/v1`. API contém regras e acesso ao banco; clientes nunca acessam PostgreSQL diretamente. Módulos NestJS: auth, users, catalog, inventory, cart, orders, payments, shipping, seo e health, conforme fase. Preferir monólito modular. Adaptadores isolam provedores externos; não inventar endpoints de ERP.

## Contratos propostos
| Método | Rota | Acesso |
|---|---|---|
| GET | /health | público, sem detalhes sensíveis |
| GET | /api/v1/products | público, publicados |
| GET | /api/v1/products/:slug | público, publicados |
| GET | /api/v1/categories | público |
| POST | /api/v1/auth/login | público, limitado |
| POST | /api/v1/cart/items | sessão proprietária |
| POST | /api/v1/orders | cliente/sessão autorizada, idempotência |
| GET | /api/v1/orders/:id | proprietário ou papel autorizado |
| POST | /api/v1/admin/products | administrador |
| PATCH | /api/v1/admin/products/:id | administrador |
| POST | /api/v1/webhooks/payments/:provider | assinatura do provedor |

Rotas ilustrativas, não contrato completo. Usar DTOs validados, paginação limitada, erros consistentes e OpenAPI. Definir autenticação por sessão ou JWT com refresh rotacionado após análise; preferir cookies HttpOnly/Secure/SameSite quando adequados, proteção CSRF conforme modelo e CORS restrito. Não armazenar tokens sensíveis em localStorage.

## Renderização e cache
Páginas públicas de catálogo renderizadas no servidor ou pré-renderizadas com revalidação; invalidar cache após publicação/preço/estoque. Checkout e conta sem cache compartilhado. Mídia otimizada com storage externo a definir. Nunca expor rascunhos ou dados pessoais em HTML público.

## Infraestrutura e testes
Compose com PostgreSQL e healthcheck, volumes locais, portas configuráveis. Variáveis documentadas, bancos separados para testes. CI: instalação com lockfile, lint, typecheck, unitários, integração e build; Playwright para jornadas. Para NestJS, escolher runner compatível (Jest ou Vitest); não impor migração sem benefício. Logs estruturados com request ID; alertas e backups antes de produção.

## Pagamentos e estoque
Criar pedido com snapshot de preços e reserva de estoque transacional; usar chave idempotente. Webhook autenticado e reconciliado com provedor determina confirmação, nunca o retorno do navegador. Expiração/cancelamento libera reserva de forma idempotente. Integrar Pix/cartão e frete em sandbox; produção é outra etapa.
