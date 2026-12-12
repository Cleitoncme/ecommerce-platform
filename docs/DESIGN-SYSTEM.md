# Design system — proposta inicial

Estilo elegante e minimalista, aplicável a múltiplos segmentos. Marca, logotipo, domínio e fotografias definitivas pendentes. Não usar ativos proprietários da loja de referência.

## Tokens provisórios
| Token | Valor sugerido |
|---|---|
| Background | #FAF8F5 |
| Surface | #FFFFFF |
| Text | #242424 |
| Muted text | #595959 |
| Primary | #36332F |
| Accent | #A58B6F (decorativo; testar contraste antes de usar em texto) |
| Border | #DDD8D1 |
| Error | #B42318 |
| Success | #166534 |

Tipografia: sans-serif legível para interface; serif opcional em títulos editoriais. Preferir fontes com licença adequada e carregamento otimizado. Espaçamento base 4/8 px, cantos discretos, sombras leves. Validar contraste WCAG em todos os estados. Não tratar tokens provisórios como marca aprovada.

## Páginas e composição
Home: cabeçalho, navegação de categorias, banner editorial, categorias em destaque, novidades, benefícios reais e rodapé. Catálogo: breadcrumb, filtros, ordenação, grid, paginação. Produto: galeria, nome/preço, seletores de variante, estoque, descrição, entrega/trocas, botão de compra. Carrinho: itens, quantidades, subtotal, frete e resumo. Checkout: etapas claras e erros acessíveis. Conta: pedidos e perfil. Admin: navegação lateral, tabelas, formulários, estado vazio, confirmação de ações destrutivas.

## Componentes
Button, Input, Select, Dialog, ProductCard, Price, VariantSelector, Breadcrumb, Pagination, FilterDrawer, CartSummary, Header, Footer, Table e Feedback. Usar shadcn/ui onde adequado; customizar tokens sem copiar layout de referência. Estados de foco, hover, loading, erro, indisponibilidade e vazio. Testar teclado, leitores de tela, zoom e redução de movimento.

## Responsividade
Mobile-first; testar larguras 360, 768, 1024 e 1440 px como amostras. Grid adaptativo (2 colunas mobile quando legível, 3–4 desktop), filtros em drawer no mobile, ações acessíveis e sem overflow horizontal. Imagens com proporções consistentes; não cortar informação essencial.

## Protótipo
Usar marca provisória neutra e produtos fictícios identificados. Validar a home e catálogo com o usuário antes de consolidar identidade. Não inserir alegações de frete, desconto, avaliações ou certificações que não tenham sido fornecidas.
