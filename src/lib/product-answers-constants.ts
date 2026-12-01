/** Respuesta cuando la ficha no alcanza; el comprador puede derivarla a un humano. */
export const PRODUCT_QUESTION_HANDOFF_REPLY =
  "Eso no está escrito en la ficha. Puedes enviarla a la tienda para que la revisen. No crea pedido ni cobra.";

export function productQuestionNeedsHandoff(reply: string) {
  return reply === PRODUCT_QUESTION_HANDOFF_REPLY;
}