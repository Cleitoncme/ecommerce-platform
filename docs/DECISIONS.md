# Registro de decisões (ADR simplificado)

| ID      | Decisão                                             | Estado               | Motivo                                              |
| ------- | --------------------------------------------------- | -------------------- | --------------------------------------------------- |
| ADR-001 | Monorepo com storefront, admin e API                | Proposta consolidada | Compartilhar padrões e manter fronteiras claras     |
| ADR-002 | Next.js / NestJS / PostgreSQL / Prisma / TypeScript | Proposta consolidada | Renderização indexável e domínio tipado             |
| ADR-003 | SEO-first e AI-ready                                | Requisito do projeto | Descoberta desde o MVP, sem garantia de ranking     |
| ADR-004 | Uma loja multissegmento, sem multiempresa no MVP    | Hipótese a validar   | Evitar complexidade não solicitada                  |
| ADR-005 | pnpm workspaces, monólito modular, Redis opcional   | Proposta técnica     | Fundação simples e evolutiva                        |
| ADR-006 | Pagamento e logística por adaptadores; ERP futuro   | Proposta consolidada | Evitar acoplamento a fornecedores ainda indefinidos |
| ADR-007 | Marca provisória e ativos independentes             | Requisito            | Identidade a definir, sem cópia                     |
| ADR-008 | Valores em centavos inteiros                        | Proposta técnica     | Precisão monetária                                  |

## Decisões da fase 0 (11/12/2026)

### ADR-009 — Linha de runtime e gerenciador

**Contexto:** Node `v24.14.0` já está instalado; a fundação precisa ser reproduzível em Windows e CI.

**Decisão:** Node.js 24 como requisito (`>=24`), pnpm `12.29.0` fixado por `packageManager` e Corepack. Usar Next.js 16, React 19, NestJS 11, TypeScript 5.9 e Prisma 7. Versões resolvidas exatas ficam no lockfile.

**Alternativa:** npm workspaces. Mantido pnpm conforme arquitetura proposta, com um único lockfile.

**Status:** adotada para a fase 0; confirmar periodicamente compatibilidade de majors.

### ADR-010 — Protótipos locais não indexáveis

**Contexto:** storefront e admin são scaffolds sem dados reais, enquanto identidade e catálogo seguem pendentes.

**Decisão:** incluir rótulos explícitos de protótipo e `noindex,nofollow` em ambas as aplicações; não adicionar sitemap ou conteúdo de oferta nesta fase.

**Consequência:** remover/ajustar as diretivas quando uma página pública real estiver pronta e revisada para indexação. `robots.txt` não substitui proteção de acesso do admin.

**Status:** adotada para fase 0.

### ADR-011 — Prisma configurado sem domínio

**Contexto:** a arquitetura requer PostgreSQL e Prisma, mas o ROADMAP reserva o schema de negócio para fase 2.

**Decisão:** adicionar configuração compatível com Prisma 7 e datasource PostgreSQL, sem modelos ou migration nesta fase.

**Consequência:** API ainda não consulta banco; health indica somente disponibilidade do processo HTTP.

**Status:** adotada para fase 0.

Para novas decisões, registrar data, contexto, alternativas, decisão, consequências e status. Hipóteses não representam aprovação do usuário.
