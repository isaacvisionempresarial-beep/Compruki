import type { ResolveApprovalState } from "@/server/approval-actions-types";
import { resolveDraftCore } from "@/server/approval-actions-resolve-draft-run-core";

export async function resolveDraft(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
  formData: FormData,
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return {
      error: "Solo el propietario puede aprobar un borrador y escribirlo en el catálogo.",
      message: null,
    };
  }

  try {
    return await resolveDraftCore(id, decision, userId, actorName, formData);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo resolver el borrador.",
      message: null,
    };
  }
}
