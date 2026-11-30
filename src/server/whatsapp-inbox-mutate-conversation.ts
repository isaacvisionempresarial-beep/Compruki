import { type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { syncOpenFollowupsFromConversation } from "@/server/followups";
import {
  normalizeWaPhone,
  upsertWhatsAppConversation,
} from "@/server/whatsapp/connection";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";

export async function updateConversationPipeline(
  tenantId: string,
  conversationId: string,
  stage: FollowupStageId,
  status?: "open" | "pending" | "closed",
): Promise<{ syncWarning: string | null }> {
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousStage = existing.pipelineStage;
  const stageChanged = previousStage !== stage;
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      pipeline_stage: stage,
      ...(status ? { status } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  // Status-only: no reescribe etapas CRM. Si cambió etapa: solo las que espejaban la anterior.
  let syncWarning: string | null = null;
  if (stageChanged && data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      stage,
      previousStage,
      stageScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar la etapa al CRM.";
    }
  }
  return { syncWarning };
}

export async function updateConversationContactName(
  tenantId: string,
  conversationId: string,
  contactName: string,
) {
  const supabase = createAdminSupabase();
  const name = contactName.trim().slice(0, 80);
  const { error } = await supabase
    .from("whatsapp_conversations")
    .update({
      contact_name: name,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);
  if (error) throw new Error(error.message);
}

export async function assignConversation(
  tenantId: string,
  conversationId: string,
  assignedTo: string,
): Promise<{ syncWarning: string | null }> {
  const supabase = createAdminSupabase();
  const value = assignedTo.trim();
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousAssignedTo = existing.assignedTo;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      assigned_to: value,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  let syncWarning: string | null = null;
  if (data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      assignedTo: value,
      previousAssignedTo,
      assignScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar el responsable al CRM.";
    }
  }
  return { syncWarning };
}

export async function openConversationByPhone(
  tenantId: string,
  phoneRaw: string,
  contactName = "",
): Promise<InboxConversation> {
  const phone = normalizeWaPhone(phoneRaw);
  if (!phone) throw new Error("Celular inválido.");
  const id = await upsertWhatsAppConversation(tenantId, {
    phone,
    contactName,
    preview: "",
    direction: "outbound",
    bumpUnread: false,
  });
  if (!id) throw new Error("Falta la migración 021_whatsapp_inbox_crm.sql.");
  const conversation = await getInboxConversation(tenantId, id);
  if (!conversation) throw new Error("No se pudo abrir la conversación.");
  return conversation;
}