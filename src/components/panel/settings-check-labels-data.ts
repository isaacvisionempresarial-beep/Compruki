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
]);
