import { listOpenFollowups } from "@/server/followups";
import { listOpenProductQuestions } from "@/server/product-questions";
import type { PendingApproval } from "@/server/agent-central-types";

export async function listPendingFollowupApprovals(): Promise<PendingApproval[]> {
  const tasks = await listOpenFollowups(12);
  return tasks.map((task) => ({
    id: task.id,
    kind: "seguimiento" as const,
    label: task.orderNumber || task.customerName || task.phone,
    detail: [
      task.customerName || "Sin nombre",
      task.note.slice(0, 120),
      "CRM · no enviado",
    ]
      .filter(Boolean)
      .join(" · "),
    href: "/panel/clientes",
    actionable: false,
  }));
}

export async function listPendingQuestionApprovals(): Promise<PendingApproval[]> {
  const questions = await listOpenProductQuestions(20);
  return questions.map((item) => ({
    id: item.id,
    kind: "pregunta" as const,
    label: item.productSku,
    detail: `Pregunta de ficha · ${item.question.slice(0, 140)}`,
    href: `/panel/catalogo/${encodeURIComponent(item.productSku)}#preguntas-abiertas`,
    actionable: true,
    questionPreview: {
      question: item.question,
      autoReply: item.autoReply,
      sku: item.productSku,
    },
  }));
}
