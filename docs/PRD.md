# PRD — requisitos do produto

## Objetivo e atores

Visitante explora catálogo; cliente compra e acompanha pedidos; administrador opera catálogo e pedidos. Atendimento e operações podem receber permissões específicas posteriormente. MVP de uma única loja, com catálogo multissegmento e produtos com variantes.

## Requisitos funcionais

| ID   | Requisito             | Aceite mínimo                                                                                       | Prioridade     |
| ---- | --------------------- | --------------------------------------------------------------------------------------------------- | -------------- |
| RF01 | Catálogo e categorias | Listagem paginada, apenas itens publicados; categorias navegáveis                                   | MVP            |
| RF02 | Busca e filtros       | Busca textual, filtros por categoria, faixa de preço e atributos disponíveis; estado sem resultados | MVP            |
| RF03 | Página de produto     | Fotos, descrição, preço, variante, disponibilidade e URL única                                      | MVP            |
| RF04 | Carrinho              | Adicionar, alterar e remover variantes; API recalcula valores e disponibilidade                     | MVP            |
| RF05 | Checkout              | Endereço, cotação de frete, revisão do total e criação idempotente do pedido                        | MVP            |
| RF06 | Pagamento             | Pix/cartão via integração externa em sandbox; confirmação por webhook validado                      | MVP comercial  |
| RF07 | Conta do cliente      | Cadastro/login, recuperação segura, acesso apenas aos próprios pedidos                              | MVP            |
| RF08 | Administração         | CRUD de produtos, categorias, imagens, variantes, preços e estoque; publicar/despublicar            | MVP            |
| RF09 | Gestão de pedidos     | Consulta, transições válidas, registro de eventos, envio e rastreio quando disponível               | MVP            |
| RF10 | SEO de catálogo       | Campos opcionais, fallback automático, canonical, sitemap e JSON-LD coerentes                       | MVP            |
| RF11 | Favoritos             | Salvar e remover produtos; persistência definida na implementação                                   | Fase posterior |
| RF12 | Cupons                | Validade, limite de uso e cálculo no servidor; testar concorrência                                  | Fase posterior |
| RF13 | Banners e destaques   | Gestão de conteúdo e produtos em destaque, sem alegações fictícias                                  | Fase posterior |
| RF14 | Integração ERP        | Adaptador com contrato explícito, reconciliação e idempotência                                      | Futuro         |
| RF15 | Indicadores           | Pedidos, receita confirmada e estoque com definições documentadas                                   | Fase posterior |

## Requisitos não funcionais

- Segurança: RBAC, proteção de sessões, validação, HTTPS em produção, logs sem segredos, proteção contra abuso, testes de autorização por objeto.
- Privacidade: minimização de dados, controle de acesso, retenção documentada e fluxos para direitos de titulares; validar obrigações LGPD e comerciais antes de lançamento.
- Acessibilidade: meta WCAG 2.2 AA, teclado, contraste, foco e rótulos; verificar automaticamente e manualmente.
- Desempenho: metas de campo propostas LCP <= 2,5 s, INP <= 200 ms, CLS <= 0,1 no percentil 75; medir quando houver tráfego. Usar testes de laboratório como diagnóstico, não como prova de campo.
- Integridade: preço e estoque calculados no servidor, concorrência protegida, pagamentos e eventos idempotentes.
- Operação: migrações versionadas, backup/restauração testados, monitoramento e documentação de deploy.

## Jornadas críticas

Visitante: categoria > produto > variante > carrinho > checkout > pagamento > confirmação. Administrador: criar rascunho > variantes/imagens > estoque > publicar > receber pedido > expedir. Cliente: autenticar > consultar pedido próprio > acompanhar status.

## Fora do MVP

Marketplace, multiempresa, IA conversacional, recomendação personalizada, programa de fidelidade, aplicativo móvel, ERP efetivo e internacionalização. Checkout em produção somente após validação operacional, legal e de provedores.
