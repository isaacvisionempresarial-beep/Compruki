import { formatCop } from "@/lib/format";
import type { AnswerableProduct } from "@/lib/product-answers-types";
import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers-constants";
import {
  factLines,
  fold,
  isBarePrice,
  isPrice,
  joinLines,
  joinNames,
  matchLines,
  matchStoredQa,
} from "@/lib/product-answers-text";

export function answerProductQuestion(product: AnswerableProduct, raw: string) {
  const question = fold(raw).trim();
  if (!question) return "Escribe la pregunta.";
  if (/\b(costo|margen|comision|comisiones|ganancia|utilidad)\b/.test(question)) {
    return "Eso no está en la ficha pública.";
  }

  const stored = matchStoredQa(product.answers, raw);
  if (stored) return stored;

  const lines = factLines(product);
  const matched = matchLines(question, lines);
  if (matched.length > 0 && !isBarePrice(question)) return joinLines(matched);

  if (isPrice(question)) {
    return `El precio publicado es ${formatCop(product.price)}. Pagas al recibir. Nadie cobra aquí.`;
  }
  if (/\b(disponible|agotado|stock)\b/.test(question) || question.includes("se puede pedir")) {
    return product.available
      ? "Está disponible para pedirlo. El pedido queda pendiente de confirmación. Nadie cobra aquí."
      : "Está publicado, pero ahora no se puede pedir. El precio publicado no cambia. Nadie cobra aquí.";
  }
  if (/\b(envio|despacho|demora|llega|flete|domicilio)\b/.test(question)) {
    return "El envío no está incluido y se acuerda antes de despachar. No hay una fecha prometida. No se cobra aquí.";
  }
  if (/\b(pagar|pago|contraentrega)\b/.test(question) || question.includes("contra entrega")) {
    return "Pagas el precio publicado cuando los recibes. Nadie cobra aquí. El pedido queda pendiente de confirmación.";
  }
  if (/\b(variante|variantes|color|colores|talla|tallas|medida|medidas|tamano|tamanos|modelo)\b/.test(question)) {
    if (product.variants.length > 0) {
      const noun = product.sizeKind === "tamano" ? "Los tamaños son" : "Las tallas son";
      return `${noun} ${joinNames(product.variants)}. El precio publicado es el mismo para todas. Elegir una no cobra ni crea un pedido.`;
    }
    return "En la ficha no hay tallas ni tamaños.";
  }
  if (matched.length > 0) return joinLines(matched);
  return PRODUCT_QUESTION_HANDOFF_REPLY;
}