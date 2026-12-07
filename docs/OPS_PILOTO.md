# Ops piloto COMPRUKI (P0)

Checklist para que `compruki.com` no “parezca bien” con features apagadas.
Dropi sigue **en pausa**: no hace falta OAuth ni sync real.

## 1. Supabase — migraciones (SQL Editor, en orden)

Ejecutar si el check correspondiente en `/panel/ajustes` está en rojo:

| # | Archivo | Para qué |
|---|---------|----------|
| 001–002 | tenants, catalog/orders | Base piloto |
| 003 | `product-media` bucket | Fotos/videos de ficha |
| 004–010 | agents / drafts / runs | Centro de agentes |
| 011 | dropi_connection | Tabla; conexión sigue bloqueada |
| 012 | product_questions | AG-05 |
| 013–014 + 022 | followups / pipeline | CRM |
| 015 | store_identity | Identidad pública |
| 016 | public_rate_attempts | Rate limit multi-réplica |
| 017 | customer_profiles | Cuenta comprador |
| 018 | whatsapp_* Meta | Estado y mensajes |
| 019–020 | panel_roles + owner | Usuarios/roles |
| 021 | whatsapp_conversations | Inbox |
| 023 | `whatsapp-inbox-media` bucket | Cache media WA |
| 024–025 | tenant_faq + seeds | Bot AG-11 |
| 026 | tenant_quick_replies | Respuestas rápidas Inbox |
| 027 | panel_push_subscriptions | Web Push equipo |
| 028 | orders indexed columns | status, customer_name, total, collected |
| 029 | customer_push_subscriptions | Web Push comprador (estado de pedido) |
| 030 | shipping_included_copy | FAQ/tagline: envío incluido en el precio |
| 031 | customer_loyalty_points | Puntos (`loyalty_settings` + `loyalty_ledger`) |
| 032 | grouped_purchase_settings | Descuento compra agrupada (fijo) |
| 033 | grouped_purchase_discount_mode | Modo % 5–10 + columnas de descuento |
| 034 | prepaid_payment_settings | Pago anticipado (Wompi/MP) + % 5–10 |

Auth → URL Configuration:

- Site URL = `https://compruki.com`
- Redirect: `{SITE}/auth/callback`, `{SITE}/ingresar`, `{SITE}/tienda/cuenta`

## 2. Railway — variables

Obligatorias de arranque:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

WhatsApp:

- `META_WA_ACCESS_TOKEN`, `META_WA_PHONE_NUMBER_ID`, `META_WA_VERIFY_TOKEN`, `META_WA_APP_SECRET`
- Opcional: `META_WA_WABA_ID`, `META_WA_APP_ID`, `META_WA_GRAPH_VERSION`

Cron bot (retoma 24h + handoff→CRM):

- **`CRON_SECRET`** (obligatorio en producción; no reutilizar el verify token de Meta)
- Cron Job cada 10–15 min → `GET/POST {SITE}/api/cron/whatsapp-bot`
- Header: `Authorization: Bearer $CRON_SECRET`
- En producción **no** uses `?secret=` (rechazado)

Web Push:

- `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`
- Generar: `npx web-push generate-vapid-keys`
- Cada operador: cabecera **Avisos** o Configuración → Avisos push

OpenAI (opcional; sin clave cae a plantillas):

- `OPENAI_API_KEY`, `OPENAI_MODEL`

Correo pedidos (opcional):

- `RESEND_API_KEY`, `EMAIL_FROM`

## 3. Meta WhatsApp

- Webhook: `https://compruki.com/api/whatsapp/webhook`
- Verify token = `META_WA_VERIFY_TOKEN`
- Suscribir mensajes / estados de entrega

## 4. Verificación rápida

1. `/api/health` → `{ ok: true }`
2. `/panel/ajustes` → checks verdes (WA, FAQ, quick replies, cron, VAPID, 027–034, puntos, agrupadas, prepago)
3. Inbox: un mensaje de prueba → toast/sonido en panel + push si Avisos on
4. Cron: una corrida manual con Bearer → `ok: true` y contadores
5. Tienda: dos productos mismo envío → descuento agrupado en carrito; cuenta → puntos si 031 ok

## 5. Fuera de P0

- Dropi OAuth / sync automático
- Multitenant real
- MFA admin
