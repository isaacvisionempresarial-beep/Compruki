import { listTenantFaq, matchTenantFaq } from "@/server/tenant-faq";
import { classifyIntent, type BotIntent } from "@/server/whatsapp-bot-core";
import { buildOrderReply } from "@/server/whatsapp-bot-replies-order";
import { buildProductReply } from "@/server/whatsapp-bot-replies-product";

export async function buildReply(input: {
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

  const orderReply = await buildOrderReply({ phone: input.phone, intent });
  if (orderReply) return orderReply;

  return buildProductReply({ body: input.body, intent });
}
