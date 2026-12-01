import type { AnswerableProduct } from "@/lib/product-answers-types";
import { joinNames } from "@/lib/product-answers-text";

export function variantsAnswer(product: AnswerableProduct) {
  if (product.variants.length === 0) return "En la ficha no hay tallas ni tamaños.";
  const noun = product.sizeKind === "tamano" ? "Los tamaños son" : "Las tallas son";
  return `${noun} ${joinNames(product.variants)}. El precio publicado es el mismo para todas. Elegir una no cobra ni crea un pedido.`;
}
