import type { HealthChecks } from "@/server/health";

export type SettingsCheckLabel = {
  key: keyof HealthChecks;
  label: string;
  hint?: string;
};

export const SETTINGS_CHECK_LABELS: SettingsCheckLabel[] = [
  { key: "siteUrl", label: "NEXT_PUBLIC_SITE_URL" },
  { key: "supabaseUrl", label: "Supabase URL" },
  { key: "supabaseAnon", label: "Clave anon / publishable" },
  { key: "serviceRole", label: "Service role" },
  { key: "tenantPilot", label: "Tienda piloto" },
  {
    key: "productQuestions",
    label: "product_questions (AG-05)",
    hint: "Migración supabase/migrations/012_product_questions.sql. Sin ella el handoff falla y la bandeja queda vacía.",
  },
  {
    key: "followupTasks",
    label: "followup_tasks (AG-07)",
    hint: "013 + 014 + 022_crm_pipeline_pro.sql (asignación/vencimiento). Sin 013 no hay CRM.",
  },
  {
    key: "customerProfiles",
    label: "customer_profiles (tienda)",
    hint: "Migración supabase/migrations/017_customer_accounts.sql. Sin ella no hay cuentas de comprador.",
  },
  {
    key: "whatsappTables",
    label: "whatsapp_* (Meta)",
    hint: "Migración supabase/migrations/018_whatsapp_meta.sql. Sin ella no se guarda estado ni mensajes.",
  },
  {
    key: "whatsappInbox",
    label: "whatsapp_conversations (Inbox)",
    hint: "Migración supabase/migrations/021_whatsapp_inbox_crm.sql. Sin ella /panel/inbox y reenviar invitación quedan limitados.",
  },
  {
    key: "whatsappBotFaq",
    label: "tenant_faq_entries (Bot 024)",
    hint: "Migración supabase/migrations/024_whatsapp_bot_faq.sql (+025 seeds). Sin ella el bot no arranca.",
  },
  {
    key: "quickReplies",
    label: "tenant_quick_replies (026)",
    hint: "Migración supabase/migrations/026_tenant_quick_replies.sql. Sin ella el Inbox usa respuestas fijas.",
  },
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
];

const CRM_MIGRATION_KEYS = new Set<keyof HealthChecks>([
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

export function settingsCheckStatusClass(key: keyof HealthChecks, ok: boolean) {
  if (ok) return "text-ink";
  return CRM_MIGRATION_KEYS.has(key) ? "text-coral" : "text-ink";
}