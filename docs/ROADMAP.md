# Roadmap incremental

| Fase                         | Entrega                                                                             | Critério de saída                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 0 — Fundação                 | Monorepo, apps mínimos, PostgreSQL Compose, lint/typecheck/test/build, documentação | Execução local documentada, healthcheck e verificações reportadas |
| 1 — Identidade e protótipo   | Home, catálogo e produto com fixtures fictícias                                     | Responsivo, acessível, layout validado ou pendências registradas  |
| 2 — Domínio e catálogo       | Prisma, migrations, seed, API catálogo, admin básico                                | CRUD protegido, publicação e consultas testadas                   |
| 3 — Identidade e estoque     | Auth/RBAC, variantes, movimentos e reservas                                         | Testes de acesso e concorrência                                   |
| 4 — Comércio                 | Carrinho, pedido, checkout e área do cliente                                        | Totais no servidor, idempotência, acesso por proprietário         |
| 5 — Integrações              | Pagamento e frete sandbox, webhooks, expedição                                      | Testes de ponta a ponta e reconciliação                           |
| 6 — Administração e conteúdo | Pedidos, indicadores, favoritos/cupons conforme prioridade                          | Operações auditáveis, conteúdo original                           |
| 7 — Descoberta e lançamento  | Auditoria SEO/IA, catálogos externos, segurança, deploy                             | Checklist técnico, legal, comercial e operacional aprovado        |
| 8 — Evolução                 | ERP, otimizações e novas funções                                                    | Contratos aprovados, métricas e testes                            |

SEO e acessibilidade são transversais, não postergados até fase 7. A fase 0 antecede o protótipo para permitir execução local; é um ajuste proposto à ordem anterior. Marca definitiva pode evoluir em paralelo, sem bloquear a fundação. Não estimar prazos antes de conhecer ambiente e escopo.

## Definition of done

Requisito atendido, revisão de segurança e acessibilidade pertinente, testes executados, documentação atualizada, status real registrado. Nenhuma falha ocultada. Publicação ou push remoto apenas com autorização.

## Acompanhamento por issues

O detalhamento incremental, critérios de aceite, dependências e verificações está em `docs/KANBAN.md` e `docs/github-issues/`. Cada entrega deve ser rastreada por issue no Project `Cleitoncme/projects/2`; fases futuras ficam no backlog até refinamento. O repositório ainda precisa ser criado/conectado para sincronizar esses arquivos como issues GitHub.
## Acompanhamento por issues

O detalhamento incremental, critérios de aceite, dependências e verificações está em `docs/KANBAN.md` e `docs/github-issues/`. Cada entrega deve ser rastreada por issue no Project `Cleitoncme/projects/2`; fases futuras ficam no backlog até refinamento. O repositório ainda precisa ser criado/conectado para sincronizar esses arquivos como issues GitHub.
