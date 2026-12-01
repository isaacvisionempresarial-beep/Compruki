import { fold } from "@/server/whatsapp-bot-core-fold";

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
