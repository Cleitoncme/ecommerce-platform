# SEO, GEO e AEO

## Objetivo e limites
Maximizar descoberta, interpretação e elegibilidade de páginas públicas nos buscadores e serviços de IA. Não prometer indexação, ranking ou recomendação. Não requer API de LLM, treinamento ou chatbot. SEO técnico, qualidade editorial, reputação e dados de produto consistentes são a base.

## Implementação desde o MVP
- HTML semântico renderizado no servidor/estático, conteúdo essencial acessível sem depender de interação JavaScript. Títulos únicos, descrição, canonical absoluto, Open Graph, idioma pt-BR, headings coerentes e links internos rastreáveis.
- URLs estáveis `/produtos/[slug]`, `/categorias/[slug]`; redirects 301 quando URL muda; 404/410 quando apropriado. Controlar parâmetros e combinações de filtros para evitar indexação duplicada; não bloquear páginas que precisam receber noindex antes de verificar a estratégia.
- Sitemap dinâmico com URLs públicas canônicas e publicadas; lastmod somente quando mudança significativa. Excluir conta, admin, checkout, rascunhos e busca interna.
- robots.txt configurado por ambiente; staging protegido por autenticação. robots.txt não é controle de acesso. Permitir crawlers de busca legítimos e revisar WAF/CDN. Decidir separadamente sobre crawlers de treinamento (GPTBot).
- JSON-LD: Product/Offer (ou ProductGroup/variants quando aplicável), BreadcrumbList, Organization e dados de política/logística quando verdadeiros e suportados. Incluir nome, descrição, imagem, URL, SKU, marca real, moeda BRL, preço e disponibilidade coerentes com conteúdo visível. GTIN somente se existente. Avaliações somente autênticas. Escapar serialização JSON-LD contra injeção de HTML.
- Imagens responsivas, alt significativo, dimensões explícitas, otimização de fontes, cache e medição Core Web Vitals.

## Exemplo conceitual de robots.txt (domínio fictício)
```txt
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /checkout/
Disallow: /minha-conta/

User-agent: OAI-SearchBot
Allow: /
Disallow: /admin/
Disallow: /checkout/
Disallow: /minha-conta/

Sitemap: https://example.com/sitemap.xml
```
Adaptar ao roteamento e domínios reais. OAI-SearchBot é destinado à descoberta para busca do ChatGPT; GPTBot tem finalidade diferente. Conferir políticas oficiais vigentes antes de publicar. Áreas privadas exigem autenticação e cabeçalhos/cache adequados.

## Conteúdo e painel administrativo
Cadastrar descrições originais, atributos específicos por segmento, materiais, medidas, guias e perguntas frequentes úteis. Expor informações de entrega, devolução, contato e identidade empresarial somente quando reais. Campos SEO opcionais com fallback automático, preview aproximado, indicador de completude e validação. Não gerar avaliações falsas, páginas em massa ou texto oculto para IA. Marca e domínio são pendentes.

## Distribuição e medição
Após publicação, verificar Google Search Console e Bing Webmaster Tools, enviar sitemap, configurar Merchant Center com feed/API conforme elegibilidade. Manter IDs, preços, disponibilidade e URLs consistentes com a loja. Verificar opções oficiais de catálogos para serviços de IA e disponibilidade no Brasil antes de integrar. GA4 ou alternativa com consentimento conforme aplicável. Monitorar indexação, erros, impressões, cliques, conversões, tráfego de referência de IAs e logs de crawl; atribuição pode ser incompleta.

## Aceite técnico
HTML contém conteúdo/metadados sem JS; canonical correto; sitemap apenas com páginas públicas; JSON-LD válido e correspondente ao produto; rotas privadas protegidas; atualização de produto invalida cache; testes de URL/status e auditoria de acessibilidade/desempenho. Validar com Rich Results Test e ferramentas de inspeção após deploy.

## Referências oficiais para consulta na implementação
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/appearance/structured-data/product
- https://developers.google.com/search/docs/crawling-indexing/robots/intro
- https://platform.openai.com/docs/bots
- https://schema.org/Product
- https://search.google.com/search-console/about
- https://www.google.com/retail/solutions/merchant-center/
- https://www.bing.com/webmasters/
Links de referência a conferir na implementação; não constituem auditoria atualizada de políticas.
