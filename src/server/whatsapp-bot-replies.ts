import {
  answerProductQuestion,
  productQuestionNeedsHandoff,
} from "@/lib/product-answers";
import { recentOrdersForPhone } from "@/lib/crm-contacts";
import { listPublicProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { listTenantFaq, matchTenantFaq } from "@/server/tenant-faq";
import {
  classifyIntent,
  pickProductForMessage,
  type BotIntent,
} from "@/server/whatsapp-bot-core";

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