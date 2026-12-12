# Banco de dados — modelo conceitual

PostgreSQL + Prisma. Modelo preliminar; gerar schema e migrations somente na fase adequada. IDs UUID ou outro identificador definido em ADR; timestamps UTC, moeda BRL, valores monetários em centavos inteiros ou Decimal com estratégia única (proposta: centavos inteiros). Não usar float para dinheiro.

| Entidade | Campos principais e relações |
|---|---|
| User | id, email único normalizado, passwordHash, role, status, timestamps |
| Address | id, userId, destinatário, CEP, logradouro, número, complemento, cidade, UF, país |
| Category | id, parentId opcional, name, slug único, status |
| Product | id, name, slug único, description, brand opcional, status, seoTitle, seoDescription, timestamps |
| ProductCategory | productId, categoryId; chave composta |
| ProductImage | id, productId, url, alt, position |
| Variant | id, productId, sku único, priceCents, attributes JSON, status |
| Inventory | variantId único, onHand, reserved, version |
| StockMovement | id, variantId, delta, reason, reference, timestamp |
| StockReservation | id, orderId, variantId, quantity, expiresAt, status |
| Cart | id, userId opcional, sessionId opcional, status, expiresAt |
| CartItem | cartId, variantId, quantity; combinação única |
| Order | id, userId, status, subtotalCents, discountCents, shippingCents, totalCents, addressSnapshot, idempotencyKey |
| OrderItem | id, orderId, variantId, skuSnapshot, nameSnapshot, attributesSnapshot, quantity, unitPriceCents |
| Payment | id, orderId, provider, providerPaymentId, status, amountCents |
| WebhookEvent | provider, externalEventId, status, receivedAt; chave única composta |
| Shipment | id, orderId, provider, service, trackingCode, status |
| OrderEvent | id, orderId, type, actorId opcional, createdAt |
| Favorite | userId, productId; fase posterior |
| Coupon | code único, regras e validade; fase posterior |
| AuditLog | actorId, action, resourceId, timestamp, metadados mínimos |

## Relações essenciais
Category N:N Product; Product 1:N Variant e ProductImage; Variant 1:1 Inventory; User 1:N Order; Order 1:N OrderItem, Payment, StockReservation e OrderEvent. Shipment pode começar 1:1, evoluindo para 1:N se necessário.

## Invariantes
- Estoque disponível = onHand - reserved; ambos não negativos e reserved <= onHand. Reservar/baixar/liberar em transação com atualização condicional ou locking apropriado.
- Quantidade positiva, valores monetários não negativos, total = subtotal - desconto + frete. Preços e endereço do pedido preservados como snapshots.
- Chaves idempotentes de pedido escopadas ao ator e eventos externos únicos; processar concorrência com testes de integração.
- Não excluir registros de pedidos referenciados; usar status/arquivamento e política de retenção. Definir índices em slugs, SKU, status, chaves estrangeiras e consultas de catálogo.
- Estados propostos: Product DRAFT/PUBLISHED/ARCHIVED; Order PENDING_PAYMENT/PAID/PROCESSING/SHIPPED/DELIVERED/CANCELLED; Payment PENDING/APPROVED/FAILED/REFUNDED. Definir máquina de estados, reembolso e casos excepcionais antes do checkout.

## Dados de desenvolvimento
Seed fictício, categorias variadas, variantes, estoque e imagens próprias ou placeholders licenciados. Nenhuma credencial real. Não publicar seed em produção. Migrações aplicadas de modo controlado; nunca resetar banco de produção.
