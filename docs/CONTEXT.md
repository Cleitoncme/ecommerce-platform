# Contexto consolidado da conversa

## Objetivo
Recriar a experiência funcional de uma loja virtual tomando https://adorattab.com.br/ como referência, com layout, marca, conteúdo e implementação independentes. O site deve funcionar para vendas reais e servir de portfólio. Deve ser descoberto tanto por mecanismos tradicionais quanto por ferramentas de busca com IA.

## Definições recuperadas da conversa anterior
| Item | Definição |
|---|---|
| Repositório | ecommerce-platform |
| Segmento | Multissegmento |
| Objetivo | Loja comercial e portfólio |
| Identidade | Elegante e minimalista |
| Marca | A definir |
| ERP | Preparar integração futura |
| Arquitetura | Monorepo proposto |
| Otimização | SEO-first e AI-ready |
| Idioma | pt-BR sugerido |

As definições acima reproduzem a tabela da resposta anterior; não há registro independente do envio do formulário. Multissegmento significa suportar categorias variadas, não necessariamente marketplace ou SaaS multiempresa. Estes últimos ficam fora do MVP até confirmação.

## Evolução das decisões
1. A referência motivou catálogo, busca, filtros, favoritos, carrinho, clientes, cupons, pagamentos, frete, pedidos e administração. Recursos internos da referência não foram verificados.
2. Foi proposta implementação própria com Next.js, TypeScript, NestJS, PostgreSQL, Prisma, Tailwind CSS, Docker e GitHub. shadcn/ui, Swagger, CI e testes foram acrescentados ao plano; Redis é opcional.
3. SEO, GEO e AEO devem integrar os requisitos desde o início: HTML indexável, metadados, URLs estáveis, sitemap, robots.txt, JSON-LD, catálogos externos, desempenho e conteúdo confiável. Não há garantia de recomendação por IA, nem necessidade de chatbot ou API de LLM para esse objetivo.
4. ChatGPT auxilia planejamento/revisão; Codex no VS Code implementa e testa no ambiente local. Documentação versionada mantém continuidade.

## Pendências
Nome e domínio, logotipo, paleta definitiva, catálogo real, dados da empresa, regiões de entrega, regras comerciais/fiscais, hospedagem, orçamento, provedor de pagamento/frete, contrato ERP, política de privacidade, trocas e devoluções. Não inventar dados reais. Mercado Pago e Melhor Envio são candidatos, não contratos aprovados.

## Limites deste pacote
Não é exportação literal do histórico, nem migração de sessão. Nenhum código, serviço, domínio ou conta foi criado. As decisões técnicas adicionais dos documentos são propostas revisáveis.
