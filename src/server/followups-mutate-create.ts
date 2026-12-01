import { getPilotTenantId } from "@/server/tenant";
import { insertFollowupWithFallback } from "@/server/followups-mutate-create-insert";
import { normalizeFollowupInput, type FollowupCreateInput } from "@/server/followups-mutate-create-normalize";

export async function createFollowup(input: FollowupCreateInput): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const checked = normalizeFollowupInput(input);
  if (checked.error || !checked.values) return { error: checked.error, id: null };
  try {
    return insertFollowupWithFallback({
      tenantId: await getPilotTenantId(), ...checked.values,
      customerName: input.customerName.trim().slice(0, 120), orderNumber: (input.orderNumber ?? "").trim().slice(0, 40),
      createdBy: input.createdBy.trim().slice(0, 80),
    });
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo guardar el seguimiento.", id: null }; }
}
