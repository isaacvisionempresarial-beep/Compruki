import type { HealthChecks } from "@/server/health";
import type { SettingsCheckLabel } from "@/components/panel/settings-check-labels-types";
import { SETTINGS_CHECK_LABELS_CRM } from "@/components/panel/settings-check-labels-crm";

export const SETTINGS_CHECK_LABELS: SettingsCheckLabel[] = [
  { key: "siteUrl", label: "NEXT_PUBLIC_SITE_URL" },
  { key: "supabaseUrl", label: "Supabase URL" },
  { key: "supabaseAnon", label: "Clave anon / publishable" },
  { key: "serviceRole", label: "Service role" },
  { key: "tenantPilot", label: "Tienda piloto" },
  ...SETTINGS_CHECK_LABELS_CRM,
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
    hint: "032_grouped_purchase_settings.sql + 033_grouped_purchase_discount_mode.sql. Descuento fijo o %.",
  },
  {
    key: "prepaidPaymentSettings",
    label: "prepaid_payment_settings (034)",
    hint: "Migración supabase/migrations/034_prepaid_payment_settings.sql. Pago anticipado y % de descuento.",
  },
];

export const SETTINGS_CRM_MIGRATION_KEYS = new Set<keyof HealthChecks>([
  "productQuestions",
  "followupTasks",
  "customerProfiles",
  "whatsappTables",
  "whatsappInbox",
  "whatsappBotFaq",
  "quickReplies",
  "whatsappMetaEnv",
  "cronSecret",
  "customerPushSubscriptions",
  "shippingIncludedFaq",
  "loyaltyTables",
  "groupedPurchaseSettings",
  "prepaidPaymentSettings",
]);
