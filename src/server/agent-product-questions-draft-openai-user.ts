import type { AnswerableProduct } from "@/lib/product-answers";
import { formatCop } from "@/lib/format";

export function ownerAnswerUserJson(product: AnswerableProduct & { sku: string; title: string }, question: string): string {
  return JSON.stringify({
    question: question.trim().slice(0, 200), sku: product.sku, title: product.title,
    priceLabel: formatCop(product.price), available: product.available,
    variants: product.variants.slice(0, 12), sizeKind: product.sizeKind ?? null,
    description: product.description.slice(0, 700), highlights: product.highlights.slice(0, 400),
    answers: product.answers.slice(0, 500),
  });
}
