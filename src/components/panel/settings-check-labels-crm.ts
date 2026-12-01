import type { SettingsCheckLabel } from "@/components/panel/settings-check-labels-types";

export const SETTINGS_CHECK_LABELS_CRM: SettingsCheckLabel[] = [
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
];
