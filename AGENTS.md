# Instruções permanentes para o Codex

## Contexto e precedência
Leia README.md e os documentos relevantes em docs/ antes de alterar código. Na primeira sessão, leia todos. Use docs/CONTEXT.md para distinguir decisões consolidadas, propostas e pendências. Em caso de conflito, preserve o escopo aprovado e registre a questão; não invente credenciais, regras fiscais ou contratos de terceiros. Este arquivo orienta o repositório inteiro; instruções específicas de subpastas podem complementar estas regras.

## Forma de trabalho
- Inspecione git status, arquivos existentes e versões instaladas antes de executar comandos. Preserve alterações do usuário. Nunca execute reset destrutivo, force push ou exclusão de dados sem autorização.
- Trabalhe por pequenas entregas verificáveis, seguindo ROADMAP.md. Apresente plano curto, implemente somente a fase solicitada, execute verificações e relate resultados reais, arquivos alterados e bloqueios.
- Atualize docs/STATUS.md e registre decisões arquiteturais relevantes em docs/DECISIONS.md. Não marque tarefas não testadas como concluídas.
- Use TypeScript estrito, nomes claros, funções coesas, validação de entradas e tratamento explícito de erros. Evite abstrações prematuras, duplicação e dependências desnecessárias.
- Mantenha código e identificadores em inglês; documentação e interface inicialmente em pt-BR. Use convenções consistentes, ESLint e Prettier. Não desative regras para ocultar erros.
- Consulte documentação oficial atual das ferramentas quando necessário; registre versões compatíveis no lockfile. Não presuma versões instaladas.

## Arquitetura
Monorepo com apps/storefront (Next.js), apps/admin (Next.js), apps/api (NestJS), PostgreSQL e Prisma. A API é fonte de verdade para catálogo, preço, estoque e pedidos. Compartilhe contratos e componentes apenas quando houver necessidade. Não importe código interno da API nos front-ends. Não introduza Redis ou serviços distribuídos sem necessidade demonstrada.

## Segurança e qualidade
- Segredos exclusivamente em variáveis de ambiente; .env.example sem valores reais. Nunca registrar tokens, senhas ou dados pessoais em logs.
- Autenticação e autorização no servidor, privilégio mínimo, senhas com hash robusto, rate limiting e validação. Não confiar em preço, desconto, identidade ou permissões vindos do cliente.
- Pagamentos por provedor externo; não armazenar PAN/CVV. Validar assinatura e idempotência de webhooks. Usar sandbox até autorização de produção.
- Testar regras de domínio e integrações; e2e para jornadas críticas. Rodar lint, typecheck, testes e build disponíveis; informar falhas ou comandos não executados.
- Acessibilidade, responsividade, HTML semântico, metadados, sitemap, canonical e dados estruturados fazem parte da definição de pronto das páginas públicas.
- Nunca copiar código, textos, imagens ou identidade da Adoratta; usar apenas como referência funcional. Dados fictícios devem ser claramente identificados e não publicados como ofertas reais.

## Operações
Não publicar, enviar commits ao remoto, configurar serviços pagos ou modificar infraestrutura de produção sem solicitação explícita. Faça alterações locais reversíveis. Registre comandos de instalação e execução no README. Ao concluir uma etapa, indique como validá-la e qual é a próxima.
