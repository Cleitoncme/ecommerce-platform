# Estado do projeto

Atualizado em 11/12/2026 — fase 0 concluída; planejamento de fluxo GitHub preparado.

## GitHub e Kanban

- Project informado: `https://github.com/users/Cleitoncme/projects/2`.
- O link aponta para um GitHub Project, não para um repositório.
- Repositório local ainda sem commits e sem remote; `gh` CLI não está instalado.
- Nenhuma issue foi criada remotamente. URL/nome e visibilidade do repositório ainda são necessários para conectar e sincronizar.
- Backlog local: `docs/KANBAN.md` e issues `ECP-001` até `ECP-080` em `docs/github-issues/`.
- Templates de issue e pull request adicionados em `.github/`.

## Estado técnico

A fase 0 está concluída: monorepo pnpm, storefront/admin Next, API Nest, health endpoint, Compose PostgreSQL, configuração Prisma, CI e protótipos sem indexação.

Verificações concluídas: `corepack pnpm install`, `format:check`, `lint`, `typecheck`, `test`, `--filter @ecommerce/api test:e2e`, `build`, `docker compose config --quiet`, health HTTP `{"status":"ok"}` e `git diff --check`.

O daemon Docker não está ativo/acessível, então o container PostgreSQL não foi iniciado. Storefront/admin ainda não têm testes próprios. O endpoint health e os apps foram compilados e verificados localmente.

## Próximas ações

1. Criar o repositório GitHub vazio e informar a URL; decidir visibilidade.
2. Revisar arquivos, fazer primeiro commit/push e conectar issues ao Project existente.
3. Abrir `ECP-001`/`ECP-002` para fechar a ligação e validação ambiental.
4. Iniciar fase 1 com `ECP-010`, após aprovar direção visual.

## Pendências comerciais

Marca/domínio, logotipo, paleta aprovada, catálogo real, dados empresariais, entrega, regras fiscais, provedores de pagamento/frete, ERP, hospedagem e políticas legais continuam pendentes.
