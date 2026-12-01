import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { getPilotTenantId } from "@/server/tenant";
import { normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import {
  normalizePriority,
  type FollowupPriority,
} from "@/server/followups-core";
import { insertFollowupWithFallback } from "@/server/followups-mutate-create-insert";

export async function createFollowup(input: {
  phone: string;
  customerName: string;
  orderNumber?: string;
  note: string;
  createdBy: string;
  stage?: FollowupStageId;
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
}): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const phone = normalizeCrmPhone(input.phone);
  const note = input.note.trim().replace(/\s+/g, " ").slice(0, 400);
  const stage = normalizeFollowupStage(input.stage ?? "nuevo");
  const assignedTo = (input.assignedTo ?? "").trim().slice(0, 80);
  const priority = normalizePriority(input.priority);
  const dueAt = input.dueAt?.trim() ? new Date(input.dueAt).toISOString() : null;
  if (phone.length < 7) return { error: "Falta un teléfono válido del pedido.", id: null };
  if (note.length < 4) return { error: "Escribe una nota corta para el seguimiento.", id: null };
  if (dueAt && Number.isNaN(Date.parse(dueAt))) return { error: "Fecha de vencimiento inválida.", id: null };

  try {
    const tenantId = await getPilotTenantId();
    return insertFollowupWithFallback({
      tenantId,
      phone,
      customerName: input.customerName.trim().slice(0, 120),
      orderNumber: (input.orderNumber ?? "").trim().slice(0, 40),
      note,
      stage,
      createdBy: input.createdBy.trim().slice(0, 80),
      assignedTo,
      dueAt,
      priority,
    });
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el seguimiento.",
      id: null,
    };
  }
}