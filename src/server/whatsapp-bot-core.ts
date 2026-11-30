export const BOT_ACTOR = "Bot Compruki";
export const AGENT_ID = "AG-11";

export type BotIntent = "faq" | "product" | "order" | "handoff" | "greeting" | "skip";

export function fold(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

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

export function pickProductForMessage<T extends { sku: string; title: string }>(
  products: T[],
  raw: string,
  orderSkus: string[],
) {
  const q = fold(raw);
  if (orderSkus.length === 1) {
    const one = products.find((p) => p.sku === orderSkus[0]);
    if (one) return one;
  }
  let best: { product: T; score: number } | null = null;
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