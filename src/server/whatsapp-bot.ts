import {
  answerProductQuestion,
  productQuestionNeedsHandoff,
} from "@/lib/product-answers";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { listPublicProducts } from "@/server/catalog-store";
import { createFollowup } from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { recentOrdersForPhone } from "@/lib/crm-contacts";
import { listTenantFaq, matchTenantFaq } from "@/server/tenant-faq";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import {
  getInboxConversation,
  listInboxMessages,
  sendInboxText,
  sendInboxTemplate,
} from "@/server/whatsapp-inbox";
import { metaWaConfigured } from "@/server/whatsapp/env";

export const BOT_ACTOR = "Bot Compruki";
const AGENT_ID = "AG-11";

type BotIntent = "faq" | "product" | "order" | "handoff" | "greeting" | "skip";

function fold(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function missingBotColumns(message: string) {
  return /bot_mode|bot_handoff|human_took_over|schema cache|does not exist/i.test(message);
}

async function readConversationBotState(tenantId: string, conversationId: string) {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select("id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at, assigned_to")
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .maybeSingle();
  if (error) {
    if (missingBotColumns(error.message)) {
      const basic = await getInboxConversation(tenantId, conversationId);
      return basic
        ? {
            id: basic.id,
            phone: basic.phone,
            contactName: basic.contactName,
            botMode: "auto" as const,
            botHandoffStartedAt: null as string | null,
            botEscalatedAt: null as string | null,
            humanTookOverAt: null as string | null,
            assignedTo: basic.assignedTo,
          }
        : null;
    }
    return null;
  }
  if (!data) return null;
  const mode = String(data.bot_mode ?? "auto");
  return {
    id: String(data.id),
    phone: String(data.phone ?? ""),
    contactName: String(data.contact_name ?? ""),
    botMode: mode === "paused" || mode === "human" ? mode : ("auto" as const),
    botHandoffStartedAt: data.bot_handoff_started_at ? String(data.bot_handoff_started_at) : null,
    botEscalatedAt: data.bot_escalated_at ? String(data.bot_escalated_at) : null,
    humanTookOverAt: data.human_took_over_at ? String(data.human_took_over_at) : null,
    assignedTo: String(data.assigned_to ?? ""),
  };
}

async function patchConversationBot(
  tenantId: string,
  conversationId: string,
  patch: Record<string, unknown>,
) {
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("whatsapp_conversations")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);
  if (error && !missingBotColumns(error.message)) {
    // ignore missing columns in pilot without migration
  }
}

export async function markHumanTookOverWhatsApp(tenantId: string, conversationId: string) {
  await patchConversationBot(tenantId, conversationId, {
    bot_mode: "human",
    human_took_over_at: new Date().toISOString(),
    bot_handoff_started_at: null,
  });
}

async function countBotSendsToday(tenantId: string) {
  const supabase = createAdminSupabase();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const { count, error } = await supabase
    .from("whatsapp_messages")
    .select("id", { count: "exact", head: true })
    .eq("tenant_id", tenantId)
    .eq("direction", "outbound")
    .eq("created_by", BOT_ACTOR)
    .gte("created_at", start.toISOString());
  if (error) return 0;
  return count ?? 0;
}

function classifyIntent(raw: string): BotIntent {
  const q = fold(raw);
  if (!q.trim()) return "skip";
  if (/^(hola|buenas|buen dia|buenos dias|hey|hi)\b/.test(q) || q.length < 12) {
    if (/^(hola|buenas|buen dia|buenos dias|hey|hi)[\s!.?]*$/.test(q)) return "greeting";
  }
  if (/\b(asesor|humano|persona|alguien|operador)\b/.test(q) || q.includes("hablar con")) {
    return "handoff";
  }
  if (/\b(pedido|guia|envio|rastreo|estado|seguimiento|entreg)\b/.test(q)) return "order";
  if (
    /\b(precio|cuesta|vale|disponible|talla|tamano|color|producto|ficha|material|garantia)\b/.test(q)
  ) {
    return "product";
  }
  if (/\b(pago|pagar|horario|atienden|demora|flete|domicilio|devolucion)\b/.test(q)) return "faq";
  return "faq";
}

function pickProductForMessage(
  products: Awaited<ReturnType<typeof listPublicProducts>>,
  raw: string,
  orderSkus: string[],
) {
  const q = fold(raw);
  if (orderSkus.length === 1) {
    const one = products.find((p) => p.sku === orderSkus[0]);
    if (one) return one;
  }
  let best: { product: (typeof products)[number]; score: number } | null = null;
  for (const product of products) {
    let score = 0;
    const title = fold(product.title);
    const sku = fold(product.sku);
    if (sku && q.includes(sku)) score += 8;
    for (const token of title.split(/\s+/).filter((t) => t.length >= 4)) {
      if (q.includes(token)) score += 2;
    }
    if (orderSkus.includes(product.sku)) score += 3;
    if (score > 0 && (!best || score > best.score)) best = { product, score };
  }
  return best && best.score >= 3 ? best.product : null;
}

async function buildReply(input: {
  tenantId: string;
  phone: string;
  body: string;
  contactName: string;
}): Promise<{ intent: BotIntent; reply: string | null; handoff: boolean }> {
  const intent = classifyIntent(input.body);
  if (intent === "skip") return { intent, reply: null, handoff: false };

  if (intent === "greeting") {
    const name = input.contactName.trim().split(/\s+/)[0] || "";
    return {
      intent,
      reply: name
        ? `Hola ${name}. Soy el asistente de la tienda. ¿Buscas un producto, el estado de un pedido o información de envío/pago?`
        : "Hola. Soy el asistente de la tienda. ¿Buscas un producto, el estado de un pedido o información de envío/pago?",
      handoff: false,
    };
  }

  if (intent === "handoff") {
    return {
      intent,
      reply:
        "Claro. Te dejo con un asesor. Mientras llega, puedes contarnos el número de pedido o el producto que te interesa.",
      handoff: true,
    };
  }

  const faqEntries = await listTenantFaq(input.tenantId);
  const faqHit = matchTenantFaq(faqEntries, input.body);
  if (faqHit) {
    return { intent: "faq", reply: faqHit.answer, handoff: false };
  }

  if (intent === "order" || intent === "faq") {
    const orders = await listOrders().catch(() => []);
    const phoneOrders = recentOrdersForPhone(orders, input.phone);
    if (phoneOrders.shown.length > 0) {
      const lines = phoneOrders.shown
        .slice(0, 3)
        .map((order) => `· ${order.number} · ${order.statusLabel}`)
        .join("\n");
      return {
        intent: "order",
        reply: `Encontré estos pedidos ligados a tu celular:\n${lines}\nSi necesitas detalle de uno, indícanos el número. Un asesor confirma incidencias.`,
        handoff: false,
      };
    }
    if (intent === "order") {
      return {
        intent: "order",
        reply:
          "No veo pedidos abiertos con este celular. Compártenos el número de pedido o el celular con el que compraste y un asesor lo revisa.",
        handoff: true,
      };
    }
  }

  const products = await listPublicProducts().catch(() => []);
  const orders = await listOrders().catch(() => []);
  const product = pickProductForMessage(products, input.body, []);
  if (product) {
    const reply = answerProductQuestion(product, input.body);
    if (productQuestionNeedsHandoff(reply)) {
      return {
        intent: "product",
        reply:
          "Eso no está en la ficha del producto. Un asesor te confirma. Mientras, ¿quieres precio, disponibilidad o envío?",
        handoff: true,
      };
    }
    return { intent: "product", reply, handoff: false };
  }

  if (intent === "product") {
    return {
      intent: "product",
      reply:
        "¿De qué producto hablas? Dime el nombre o SKU. También puedo ayudarte con pedidos, envíos o pagos.",
      handoff: false,
    };
  }

  return {
    intent: "handoff",
    reply:
      "No tengo esa respuesta en la base de la tienda. Te dejo con un asesor. Si puedes, resume tu duda en una frase.",
    handoff: true,
  };
}

/** Procesa un mensaje entrante: auto-respuesta + handoff temporizado. */
export async function handleWhatsAppBotInbound(input: {
  tenantId: string;
  conversationId: string | null;
  phone: string;
  contactName: string;
  body: string;
}): Promise<{ handled: boolean; reason: string }> {
  if (!input.conversationId || !input.body.trim()) {
    return { handled: false, reason: "sin-conversacion" };
  }
  if (!metaWaConfigured()) return { handled: false, reason: "meta-off" };

  const settings = await readWhatsAppBotSettings(input.tenantId);
  if (!settings.tableReady) return { handled: false, reason: "falta-024" };
  if (!settings.enabled) return { handled: false, reason: "bot-off" };

  const policy = await evaluateAgentPolicy(AGENT_ID).catch(() => ({ ok: true, reason: "" }));
  if (!policy.ok) return { handled: false, reason: "policy" };

  const state = await readConversationBotState(input.tenantId, input.conversationId);
  if (!state) return { handled: false, reason: "sin-estado" };
  if (state.botMode === "human" || state.humanTookOverAt) {
    return { handled: false, reason: "humano" };
  }
  if (state.botMode === "paused" || state.botEscalatedAt) {
    return { handled: false, reason: "escalado" };
  }

  const sentToday = await countBotSendsToday(input.tenantId);
  if (sentToday >= settings.dailySendCap) {
    return { handled: false, reason: "cap-diario" };
  }

  // Handoff en curso: seguir intentando (C) hasta escalate (B).
  if (state.botHandoffStartedAt) {
    const started = new Date(state.botHandoffStartedAt).getTime();
    const elapsedMin = (Date.now() - started) / 60_000;
    if (elapsedMin >= settings.handoffEscalateMinutes) {
      await escalateToCrm(input.tenantId, state.phone, state.contactName, input.body);
      await patchConversationBot(input.tenantId, input.conversationId, {
        bot_mode: "paused",
        bot_escalated_at: new Date().toISOString(),
      });
      try {
        await sendInboxText({
          tenantId: input.tenantId,
          conversationId: input.conversationId,
          body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
          actorName: BOT_ACTOR,
        });
      } catch {
        /* ventana cerrada */
      }
      return { handled: true, reason: "escalado-crm" };
    }
    if (elapsedMin < settings.handoffRetryMinutes) {
      const built = await buildReply(input);
      if (built.reply && !built.handoff) {
        try {
          await sendInboxText({
            tenantId: input.tenantId,
            conversationId: input.conversationId,
            body: built.reply.slice(0, 4000),
            actorName: BOT_ACTOR,
          });
          await patchConversationBot(input.tenantId, input.conversationId, {
            bot_last_intent: built.intent,
          });
          return { handled: true, reason: "reintento-ok" };
        } catch {
          return { handled: false, reason: "envio-fallo" };
        }
      }
      // Sigue en handoff: mensaje breve de espera.
      try {
        await sendInboxText({
          tenantId: input.tenantId,
          conversationId: input.conversationId,
          body: "Sigo intentando ayudarte con lo que está en la ficha y las FAQ. Un asesor tomará el chat si hace falta.",
          actorName: BOT_ACTOR,
        });
      } catch {
        /* ignore */
      }
      return { handled: true, reason: "handoff-espera" };
    }
    // Zona entre retry y escalate: no reiniciar el timer ni re-clasificar.
    try {
      await sendInboxText({
        tenantId: input.tenantId,
        conversationId: input.conversationId,
        body: "Un asesor te atenderá en breve. Si puedes, deja el número de pedido o el producto en una frase.",
        actorName: BOT_ACTOR,
      });
    } catch {
      /* ignore */
    }
    return { handled: true, reason: "handoff-en-espera" };
  }

  const built = await buildReply(input);
  await patchConversationBot(input.tenantId, input.conversationId, {
    bot_last_intent: built.intent,
  });

  if (built.handoff) {
    await patchConversationBot(input.tenantId, input.conversationId, {
      bot_handoff_started_at: new Date().toISOString(),
    });
  }

  if (!built.reply) return { handled: false, reason: "sin-respuesta" };

  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: built.reply.slice(0, 4000),
      actorName: BOT_ACTOR,
    });
    await recordAgentRun({
      agentId: AGENT_ID,
      status: "succeeded",
      summary: `Bot WA · ${built.intent}${built.handoff ? " · handoff" : ""} · ${input.phone}`,
      createdBy: null,
      actorName: BOT_ACTOR,
    }).catch(() => undefined);
    return { handled: true, reason: built.handoff ? "handoff-inicio" : "ok" };
  } catch (error) {
    return {
      handled: false,
      reason: error instanceof Error ? error.message.slice(0, 80) : "envio-fallo",
    };
  }
}

async function escalateToCrm(
  tenantId: string,
  phone: string,
  customerName: string,
  lastBody: string,
) {
  await createFollowup({
    phone,
    customerName,
    orderNumber: "",
    note: `Bot WA · handoff tras espera. Último mensaje: ${lastBody.slice(0, 180)}`,
    stage: "contactar",
    assignedTo: "",
    dueAt: new Date().toISOString().slice(0, 10),
    priority: "high",
    createdBy: BOT_ACTOR,
  }).catch(() => undefined);
  void tenantId;
}

/**
 * Escala a CRM los handoffs que ya cumplieron el tiempo, sin esperar otro mensaje del cliente.
 * Sin esto, si el cliente deja de escribir, el caso nunca pasa a CRM.
 */
export async function processTimedBotHandoffs(tenantId: string, limit = 20) {
  const settings = await readWhatsAppBotSettings(tenantId);
  if (!settings.enabled || !settings.tableReady) {
    return { scanned: 0, escalated: 0 };
  }
  const supabase = createAdminSupabase();
  const cutoff = new Date(
    Date.now() - settings.handoffEscalateMinutes * 60_000,
  ).toISOString();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select(
      "id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at",
    )
    .eq("tenant_id", tenantId)
    .neq("status", "closed")
    .not("bot_handoff_started_at", "is", null)
    .is("bot_escalated_at", null)
    .lte("bot_handoff_started_at", cutoff)
    .order("bot_handoff_started_at", { ascending: true })
    .limit(Math.min(80, Math.max(1, limit * 2)));
  if (error || !data) return { scanned: 0, escalated: 0 };

  let scanned = 0;
  let escalated = 0;
  for (const row of data) {
    if (escalated >= limit) break;
    scanned += 1;
    if (row.human_took_over_at || row.bot_mode === "human") continue;
    const conversationId = String(row.id);
    const phone = String(row.phone ?? "");
    const contactName = String(row.contact_name ?? "");
    const messages = await listInboxMessages(tenantId, conversationId, 12).catch(() => []);
    const lastInbound = [...messages].reverse().find((m) => m.direction === "inbound");
    const lastBody = lastInbound?.body?.trim() || "Sin mensaje reciente";
    await escalateToCrm(tenantId, phone, contactName, lastBody);
    await patchConversationBot(tenantId, conversationId, {
      bot_mode: "paused",
      bot_escalated_at: new Date().toISOString(),
    });
    try {
      await sendInboxText({
        tenantId,
        conversationId,
        body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
        actorName: BOT_ACTOR,
      });
    } catch {
      /* ventana cerrada */
    }
    escalated += 1;
  }
  return { scanned, escalated };
}

/** Retoma + handoffs vencidos (cron o botón del panel). */
export async function runWhatsAppBotMaintenance(
  tenantId: string,
  opts?: { reengageLimit?: number; handoffLimit?: number },
) {
  const [reengage, handoffs] = await Promise.all([
    reengageWhatsAppBotWindows(tenantId, opts?.reengageLimit ?? 12),
    processTimedBotHandoffs(tenantId, opts?.handoffLimit ?? 20),
  ]);
  return { reengage, handoffs };
}

/** Retoma chats con ventana por cerrar sin humano (texto libre si aún cabe). */
export async function reengageWhatsAppBotWindows(tenantId: string, limit = 12) {
  const settings = await readWhatsAppBotSettings(tenantId);
  if (!settings.enabled || !settings.reengageEnabled || !settings.tableReady) {
    return { scanned: 0, sent: 0 };
  }
  const supabase = createAdminSupabase();
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000;
  const urgentMs = settings.reengageHoursBeforeClose * 60 * 60 * 1000;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select("id, phone, contact_name, last_message_at, last_direction, bot_mode, human_took_over_at")
    .eq("tenant_id", tenantId)
    .eq("last_direction", "inbound")
    .neq("status", "closed")
    .order("last_message_at", { ascending: true })
    .limit(80);
  if (error || !data) return { scanned: 0, sent: 0 };

  let sent = 0;
  let scanned = 0;
  for (const row of data) {
    if (sent >= limit) break;
    scanned += 1;
    if (row.human_took_over_at || row.bot_mode === "human") continue;
    const at = new Date(String(row.last_message_at ?? "")).getTime();
    if (!Number.isFinite(at)) continue;
    const left = at + windowMs - now;
    if (left <= 0 || left > urgentMs) continue;

    const conversationId = String(row.id);
    const messages = await listInboxMessages(tenantId, conversationId, 20).catch(() => []);
    const lastOutbound = [...messages].reverse().find((m) => m.direction === "outbound");
    if (lastOutbound && lastOutbound.createdBy !== BOT_ACTOR) continue;
    // Evitar spam: no reenviar si el bot ya avisó en la última hora.
    if (
      lastOutbound?.createdBy === BOT_ACTOR &&
      Date.now() - new Date(lastOutbound.createdAt).getTime() < 60 * 60 * 1000
    ) {
      continue;
    }

    const hoursLeft = Math.max(1, Math.round(left / 3_600_000));
    try {
      await sendInboxText({
        tenantId,
        conversationId,
        body: `Hola. Quedan unas ${hoursLeft} h de ventana de WhatsApp para seguir en este chat. ¿Te ayudamos con tu pedido o producto antes de que se cierre?`,
        actorName: BOT_ACTOR,
      });
      sent += 1;
    } catch {
      // Ventana ya cerrada o error Meta: intentar plantilla saludo si existe.
      try {
        await sendInboxTemplate({
          tenantId,
          conversationId,
          templateName: "saludo_compruki",
          language: "es_CO",
          values: [String(row.contact_name || "cliente").split(/\s+/)[0] || "cliente"],
          actorName: BOT_ACTOR,
        });
        sent += 1;
      } catch {
        /* ignore */
      }
    }
  }
  return { scanned, sent };
}
