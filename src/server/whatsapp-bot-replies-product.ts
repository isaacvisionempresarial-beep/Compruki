import {
  answerProductQuestion,
  productQuestionNeedsHandoff,
} from "@/lib/product-answers";
import { listPublicProducts } from "@/server/catalog-store";
import { pickProductForMessage, type BotIntent } from "@/server/whatsapp-bot-core";

export async function buildProductReply(input: {
  body: string;
  intent: BotIntent;
}): Promise<{ intent: BotIntent; reply: string | null; handoff: boolean }> {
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

  if (input.intent === "product") {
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
