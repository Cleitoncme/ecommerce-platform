# Prompt inicial — copiar para o Codex no VS Code

Atue como arquiteto de software e desenvolvedor full-stack sênior. Estamos iniciando o ecommerce-platform, uma plataforma de e-commerce multissegmento, loja comercial e portfólio, com identidade elegante e minimalista, marca ainda indefinida, SEO-first e AI-ready, e preparação para futura integração ERP.

Leia AGENTS.md, README.md e todos os arquivos de docs/ antes de implementar. Use https://adorattab.com.br/ exclusivamente como referência funcional, sem copiar código, imagens, textos ou identidade. Não presuma acesso ao histórico do ChatGPT; CONTEXT.md contém o contexto consolidado.

Execute somente a fase 0 do roadmap nesta sessão:

1. Inspecione o diretório, git status, Node, gerenciador de pacotes, Docker e Compose. Preserve arquivos existentes e reporte bloqueios.
2. Verifique compatibilidade das versões estáveis e registre decisões; proponha plano curto antes das alterações.
3. Inicialize monorepo com workspaces, Next.js + TypeScript para storefront/admin e NestJS para API. Configure TypeScript estrito, lint, formatação, scripts de build/typecheck/test e lockfile. Evite dependências opcionais sem necessidade.
4. Configure PostgreSQL em Docker Compose, .env.example e .gitignore, sem segredos. Prepare conexão Prisma conforme compatibilidade; não implementar todo o schema de negócio nesta fase.
5. Crie páginas mínimas identificadas como protótipo e health endpoint da API, sem dados comerciais reais. Inclua base semântica e metadados provisórios; não expor staging à indexação pública.
6. Configure CI inicial quando viável. Execute verificações locais disponíveis e registre comandos/resultados exatos. Se faltar ferramenta, documente instalação e prossiga com etapas independentes seguras.
7. Atualize README.md com comandos reais, docs/STATUS.md e docs/DECISIONS.md. Apresente arquivos alterados, testes, limitações e próxima etapa proposta.

Não implementar checkout, pagamento, ERP, autenticação completa, catálogo completo ou deploy agora. Não criar repositório remoto, fazer push, publicar ou contratar serviços sem autorização. Não sobrescrever a documentação sem preservar requisitos. Encerre após a fundação e revisão dos resultados.
