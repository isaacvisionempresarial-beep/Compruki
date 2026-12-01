import { revalidatePath } from "next/cache";
import { pack, type InboxActionState } from "@/server/whatsapp-inbox-pack";

export function revalidateInboxCrm() {
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  revalidatePath("/panel");
}

export async function packResolveFollowupResult(
  tenantId: string,
  conversationId: string,
  status: "done" | "dismissed",
): Promise<InboxActionState> {
  const data = await pack(tenantId, conversationId || null);
  return {
    ...data,
    error: null,
    ok: status === "done" ? "Seguimiento marcado como hecho." : "Seguimiento descartado.",
    draft: null,
  };
}

export async function packResolveFollowupError(
  tenantId: string,
  conversationId: string,
  error: unknown,
): Promise<InboxActionState> {
  const data = await pack(tenantId, conversationId || null);
  return {
    ...data,
    error: error instanceof Error ? error.message : "No se pudo cerrar el seguimiento.",
    ok: null,
    draft: null,
  };
}
