# Kanban e backlog de desenvolvimento

Este backlog traduz o roadmap em issues revisáveis. Cada issue deve ser movida no Project conforme o trabalho avança; somente trabalho pronto e priorizado entra em execução. Fases futuras são planejamento, não autorização para antecipar integrações comerciais ou publicação.

## Colunas sugeridas no GitHub Project

1. **Backlog** — ideias e fases ainda não refinadas.
2. **Ready** — critérios de aceite, dependências e riscos claros.
3. **In progress** — uma issue em execução por responsável.
4. **Review** — implementação concluída, aguardando checks e revisão.
5. **Done** — critérios cumpridos, validações registradas e documentação atualizada.
6. **Blocked** — ferramenta, decisão ou acesso pendente.

## Campos sugeridos

- **Phase:** 0–8 conforme `ROADMAP.md`.
- **Area:** Product, Storefront, Admin, API, Data, Security, QA, SEO, Operations.
- **Priority:** P0 blocker, P1 MVP, P2 after MVP, P3 future.
- **Size:** XS, S, M, L; issue L deve ser dividida antes de entrar em Ready.
- **Risk:** Low, Medium, High.

## Regras de validação para mover a Done

- Critérios da issue atendidos e evidência anexada (comando/resultado ou captura útil).
- CI verde: install frozen, lint, typecheck, testes e build aplicáveis.
- Segurança revisada: autorização no servidor, validação, dados sensíveis, logs e dependências afetadas.
- Acessibilidade revisada nas interfaces: semântica, teclado, foco, labels, contraste e responsividade.
- Documentação e `docs/STATUS.md` atualizados; decisões arquiteturais novas registradas em `docs/DECISIONS.md`.
- Sem segredos, dados pessoais reais, conteúdo copiado da referência ou ofertas fictícias apresentadas como reais.

## Estrutura das issues

As descrições completas, em formato copiável para GitHub Issues, estão em [`docs/github-issues/`](github-issues/). Use os IDs locais no título e preserve dependências indicadas. Ao criar o repositório, habilite Issues e vincule cada issue ao Project `Cleitoncme/projects/2`.

## Ordem inicial sugerida

1. `ECP-001` — criar/conectar repositório, Project e automações de issue/PR.
2. `ECP-002` — concluir fase 0: validação Docker/PostgreSQL e workflow CI no GitHub.
3. `ECP-010` a `ECP-013` — fase 1 de identidade e protótipo.
4. Fases 2–8 permanecem no Backlog até refinamento e prioridade explícitos.
