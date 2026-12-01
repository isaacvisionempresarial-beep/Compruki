import { revalidatePath } from "next/cache";
import { recordAgentRun } from "@/server/agent-runs";
import { createProductQuestion } from "@/server/product-questions";
import type { SendProductQuestionState } from "@/server/product-question-actions-types";

export async function createProductQuestionHandoff(
  sku: string,
  question: string,
  autoReply: string,
): Promise<SendProductQuestionState> {
  // Público: solo bandeja. No llama OpenAI (evita abuso de coste desde la tienda).
  const created = await createProductQuestion({
    productSku: sku,
    question,
    autoReply,
  });
  if (created.error) return { error: created.error, message: null };

  if (!created.duplicate) {
    await recordAgentRun({
      agentId: "AG-05",
      status: "succeeded",
      summary: `Handoff humano · sin modelo público · ${sku} · ${question.slice(0, 100)}`,
      costEstimateCop: 0,
    });

    revalidatePath("/panel");
    revalidatePath("/panel/agentes");
    revalidatePath("/panel/catalogo");
    revalidatePath(`/panel/catalogo/${encodeURIComponent(sku)}`);
    revalidatePath(`/tienda/producto/${encodeURIComponent(sku)}`);
  }

  return {
    error: null,
    message: created.duplicate
      ? "Esa pregunta ya está en la bandeja de la tienda. La revisan cuando puedan. No crea pedido ni cobra."
      : "Quedó en la bandeja de la tienda. La revisan cuando puedan. No crea pedido ni cobra.",
  };
}
