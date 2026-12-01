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