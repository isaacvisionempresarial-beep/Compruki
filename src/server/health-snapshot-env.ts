import type { HealthChecks } from "@/server/health-types";
import { openAIKeyConfigured } from "@/server/openai-client";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { pushVapidConfigured } from "@/server/push/env";

export function buildEnvHealthChecks(): HealthChecks {
  return {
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
    cronSecret: Boolean(
      process.env.CRON_SECRET?.trim() ||
        (!(process.env.NEXT_PUBLIC_SITE_URL || "").includes("compruki.com") &&
          process.env.META_WA_VERIFY_TOKEN?.trim()),
    ),
    pushVapid: pushVapidConfigured(),
    pushSubscriptions: false,
    ordersIndexed: false,
    customerPushSubscriptions: false,
    shippingIncludedFaq: false,
    loyaltyTables: false,
    groupedPurchaseSettings: false,
    prepaidPaymentSettings: false,
    openaiKey: openAIKeyConfigured(),
  };
}
