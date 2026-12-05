import { createAdminSupabase } from "@/lib/supabase/admin";
import { phoneCandidates } from "@/server/followups-core";

async function advanceStages(input: { tenantId: string; phone: string }, to: string, from: string[]) {
  const phones = phoneCandidates(input.phone);
  if (phones.length === 0) return;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  await supabase
    .from("whatsapp_conversations")
    .update({ pipeline_stage: to, updated_at: now })
    .eq("tenant_id", input.tenantId)
    .in("phone", phones)
    .in("pipeline_stage", from);
  await supabase
    .from("followup_tasks")
    .update({ stage: to, updated_at: now })
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", phones)
    .in("stage", from);
}

/** Cliente respondió después de contacto → Negociación. */
export async function advancePipelineOnCustomerReply(input: { tenantId: string; phone: string }) {
  await advanceStages(input, "negociacion", ["contactar", "espera"]);
}

/** Operador escribió por WhatsApp → En espera. */
export async function advancePipelineOnOperatorOutbound(input: { tenantId: string; phone: string }) {
  await advanceStages(input, "espera", ["nuevo", "contactar"]);
}

/** Hay pedido nuevo → Pedido (desde etapas previas). */
export async function advancePipelineOnOrderPlaced(input: { tenantId: string; phone: string }) {
  await advanceStages(input, "pedido", ["nuevo", "contactar", "espera", "negociacion", "postventa"]);
}

/** Pedido entregado → Postventa. */
export async function advancePipelineOnOrderDelivered(input: { tenantId: string; phone: string }) {
  await advanceStages(input, "postventa", ["nuevo", "contactar", "espera", "negociacion", "pedido"]);
}
