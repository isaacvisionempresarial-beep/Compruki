import { createAdminSupabase } from "@/lib/supabase/admin";
import { probeCustomerProfilesTable } from "@/server/customer-auth";
import { probeFollowupsTable } from "@/server/followups";
import { openAIKeyConfigured, probeOpenAI } from "@/server/openai-client";
import { probeProductQuestionsTable } from "@/server/product-questions";
import { probeTenantFaqTable } from "@/server/tenant-faq";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies";
import { probeWhatsAppTables } from "@/server/whatsapp/connection";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { probeOrdersIndexedColumns } from "@/server/pg-persistence";
import { pushVapidConfigured } from "@/server/push/env";
import { probePushSubscriptionsTable } from "@/server/push/subscriptions";
import { probeInboxTables } from "@/server/whatsapp-inbox";

export type HealthChecks = {
  siteUrl: boolean;
  supabaseUrl: boolean;
  supabaseAnon: boolean;
  serviceRole: boolean;
  tenantPilot: boolean;
  /** Tabla AG-05; no bloquea ok del deploy. */
  productQuestions: boolean;
  /** Tabla AG-07 CRM; no bloquea ok. */
  followupTasks: boolean;
  /** Perfiles de comprador (017); no bloquea ok. */
  customerProfiles: boolean;
  /** Tablas WhatsApp Meta (018); no bloquea ok. */
  whatsappTables: boolean;
  /** Conversaciones inbox + CRM (021); no bloquea ok. */
  whatsappInbox: boolean;
  /** FAQ bot (024); no bloquea ok. */
  whatsappBotFaq: boolean;
  /** Respuestas rápidas Inbox (026); no bloquea ok. */
  quickReplies: boolean;
  /** Credenciales META_WA_* presentes; no bloquea ok. */
  whatsappMetaEnv: boolean;
  /** CRON_SECRET o META_WA_VERIFY_TOKEN para /api/cron/whatsapp-bot. */
  cronSecret: boolean;
  /** VAPID keys para Web Push del panel. */
  pushVapid: boolean;
  /** Tabla panel_push_subscriptions (027). */
  pushSubscriptions: boolean;
  /** Columnas status/customer_name/total/collected en orders (028). */
  ordersIndexed: boolean;
  /** Clave presente; el probe vivo va en openaiConnected. No bloquea ok. */
  openaiKey: boolean;
};

export type HealthSnapshot = {
  ok: boolean;
  dropiConnected: false;
  openaiConnected: boolean;
  checks: HealthChecks;
};

/** Snapshot completo para el panel. GET /api/health público solo expone ok. */
export async function getHealthSnapshot(): Promise<HealthSnapshot> {
  const checks: HealthChecks = {
    siteUrl: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
    supabaseUrl: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()),
    supabaseAnon: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim(),
    ),
    serviceRole: Boolean(
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.SUPABASE_SECRET_KEY?.trim(),
    ),
    tenantPilot: false,
    productQuestions: false,
    followupTasks: false,
    customerProfiles: false,
    whatsappTables: false,
    whatsappInbox: false,
    whatsappBotFaq: false,
    quickReplies: false,
    whatsappMetaEnv: metaWaConfigured(),
    // Producción debe usar CRON_SECRET dedicado (no el verify token de Meta).
    cronSecret: Boolean(
      process.env.CRON_SECRET?.trim() ||
        (!(process.env.NEXT_PUBLIC_SITE_URL || "").includes("compruki.com") &&
          process.env.META_WA_VERIFY_TOKEN?.trim()),
    ),
    pushVapid: pushVapidConfigured(),
    pushSubscriptions: false,
    ordersIndexed: false,
    openaiKey: openAIKeyConfigured(),
  };

  if (checks.supabaseUrl && checks.serviceRole) {
    try {
      const supabase = createAdminSupabase();
      const { data, error } = await supabase.from("tenants").select("id").eq("slug", "tienda-piloto").maybeSingle();
      checks.tenantPilot = !error && Boolean(data?.id);
    } catch {
      checks.tenantPilot = false;
    }
    const [
      productQuestions,
      followupTasks,
      customerProfiles,
      whatsappTables,
      whatsappInbox,
      whatsappBotFaq,
      quickReplies,
      pushSubscriptions,
      ordersIndexed,
    ] = await Promise.all([
      probeProductQuestionsTable(),
      probeFollowupsTable(),
      probeCustomerProfilesTable(),
      probeWhatsAppTables(),
      probeInboxTables(),
      probeTenantFaqTable(),
      probeTenantQuickRepliesTable(),
      probePushSubscriptionsTable(),
      probeOrdersIndexedColumns(),
    ]);
    checks.productQuestions = productQuestions;
    checks.followupTasks = followupTasks;
    checks.customerProfiles = customerProfiles;
    checks.whatsappTables = whatsappTables;
    checks.whatsappInbox = whatsappInbox;
    checks.whatsappBotFaq = whatsappBotFaq;
    checks.quickReplies = quickReplies;
    checks.pushSubscriptions = pushSubscriptions;
    checks.ordersIndexed = ordersIndexed;
  }

  const openaiProbe = await probeOpenAI();
  const openaiConnected = openaiProbe.ok;

  const ok =
    checks.siteUrl && checks.supabaseUrl && checks.supabaseAnon && checks.serviceRole && checks.tenantPilot;

  return {
    ok,
    dropiConnected: false,
    openaiConnected,
    checks,
  };
}
