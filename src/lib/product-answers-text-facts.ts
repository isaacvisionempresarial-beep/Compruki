import type { AnswerableProduct } from "@/lib/product-answers-types";

export function factLines(product: AnswerableProduct) {
  return [product.description, product.highlights, product.answers]
    .flatMap((block) => block.split(/\n/))
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const asReply = line.match(/^R:\s*(.+)$/i);
      if (asReply) return asReply[1].trim();
      return line;
    })
    .filter((line) => line.length > 0 && !/^P:\s*/i.test(line));
}
