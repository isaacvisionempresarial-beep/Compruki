import { fold } from "@/server/whatsapp-bot-core-fold";

export { fold } from "@/server/whatsapp-bot-core-fold";
export { pickProductForMessage } from "@/server/whatsapp-bot-core-product";

export const BOT_ACTOR = "Bot Compruki";
export const AGENT_ID = "AG-11";

export type BotIntent = "faq" | "product" | "order" | "handoff" | "greeting" | "skip";

export function missingBotColumns(message: string) {
  return /bot_mode|bot_handoff|human_took_over|schema cache|does not exist/i.test(message);
}

export function classifyIntent(raw: string): BotIntent {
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
