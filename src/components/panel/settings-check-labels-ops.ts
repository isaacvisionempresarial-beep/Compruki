import type { SettingsCheckLabel } from "@/components/panel/settings-check-labels-types";

export const SETTINGS_CHECK_LABELS_OPS: SettingsCheckLabel[] = [
  { key: "siteUrl", label: "NEXT_PUBLIC_SITE_URL" },
  { key: "supabaseUrl", label: "Supabase URL" },
  { key: "supabaseAnon", label: "Clave anon / publishable" },
  { key: "serviceRole", label: "Service role" },
  { key: "tenantPilot", label: "Tienda piloto" },
  {
    key: "whatsappMetaEnv",
    label: "META_WA_* (Railway)",
    hint: "Token, Phone Number ID, verify token y app secret. Panel: /panel/whatsapp.",
  },
  {
    key: "cronSecret",
    label: "CRON_SECRET (retoma bot)",
    hint: "En producción solo CRON_SECRET + Bearer. Guía: docs/OPS_PILOTO.md. Cron cada 10–15 min → /api/cron/whatsapp-bot.",
  },
  {
    key: "pushVapid",
    label: "VAPID (Web Push)",
    hint: "NEXT_PUBLIC_VAPID_PUBLIC_KEY + VAPID_PRIVATE_KEY. Generar: npx web-push generate-vapid-keys.",
  },
  {
    key: "pushSubscriptions",
    label: "panel_push_subscriptions (027)",
    hint: "Migración supabase/migrations/027_panel_push_subscriptions.sql. Sin ella no se guardan dispositivos.",
  },
  {
    key: "ordersIndexed",
    label: "orders status/total (028)",
    hint: "Migración supabase/migrations/028_orders_indexed_columns.sql. Indexa status, nombre, total y cobro.",
  },
  {
    key: "customerPushSubscriptions",
    label: "customer_push_subscriptions (029)",
    hint: "Migración supabase/migrations/029_customer_push_subscriptions.sql. Avisos push al comprador.",
  },
  {
    key: "shippingIncludedFaq",
    label: "FAQ envío incluido (030)",
    hint: "Migración supabase/migrations/030_shipping_included_copy.sql. Copy de flete incluido en FAQ.",
  },
  {
    key: "loyaltyTables",
    label: "loyalty_settings / ledger (031)",
    hint: "Migración supabase/migrations/031_customer_loyalty_points.sql. Puntos y canje.",
  },
  {
    key: "groupedPurchaseSettings",
    label: "grouped_purchase_settings (032–033)",
    hint: "032 + 033. Descuento fijo o % en compras agrupadas.",
  },
  {
    key: "prepaidPaymentSettings",
    label: "prepaid_payment_settings (034)",
    hint: "Migración 034_prepaid_payment_settings.sql. Pago anticipado y % de descuento.",
  },
];
