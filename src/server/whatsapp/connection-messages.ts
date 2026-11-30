import { createAdminSupabase } from "@/lib/supabase/admin";

export type RecentWaMessage = {
  id: string;
  waMessageId: string;
  direction: "inbound" | "outbound";
  phone: string;
  contactName: string;
  body: string;
  messageType: string;
  deliveryStatus: string;
  createdBy: string;
  createdAt: string;
};

export async function listRecentWhatsAppMessages(tenantId: string, limit = 20): Promise<RecentWaMessage[]> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_messages")
      .select(
        "id, wa_message_id, direction, phone, contact_name, body, message_type, delivery_status, created_by, created_at",
      )
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data.map((row) => ({
      id: String(row.id),
      waMessageId: String(row.wa_message_id),
      direction: row.direction === "outbound" ? "outbound" : "inbound",
      phone: String(row.phone),
      contactName: String(row.contact_name ?? ""),
      body: String(row.body ?? ""),
      messageType: String(row.message_type ?? "text"),
      deliveryStatus: String(row.delivery_status ?? ""),
      createdBy: String(row.created_by ?? ""),
      createdAt: String(row.created_at),
    }));
  } catch {
    return [];
  }
}

export async function upsertWhatsAppConversation(
  tenantId: string,
  input: {
    phone: string;
    contactName?: string;
    preview: string;
    direction: "inbound" | "outbound";
    bumpUnread?: boolean;
  },
): Promise<string | null> {
  const phone = input.phone.trim();
  if (!phone) return null;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  const { data: existing } = await supabase
    .from("whatsapp_conversations")
    .select("id, unread_count, contact_name")
    .eq("tenant_id", tenantId)
    .eq("phone", phone)
    .maybeSingle();

  if (existing?.id) {
    const unread = input.bumpUnread ? Number(existing.unread_count || 0) + 1 : Number(existing.unread_count || 0);
    await supabase
      .from("whatsapp_conversations")
      .update({
        contact_name: input.contactName?.trim() || existing.contact_name || "",
        last_message_at: now,
        last_message_preview: input.preview.slice(0, 180),
        last_direction: input.direction,
        unread_count: unread,
        status: "open",
        updated_at: now,
      })
      .eq("id", existing.id);
    return String(existing.id);
  }

  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .insert({
      tenant_id: tenantId,
      phone,
      contact_name: input.contactName?.trim() || "",
      status: "open",
      pipeline_stage: "nuevo",
      last_message_at: now,
      last_message_preview: input.preview.slice(0, 180),
      last_direction: input.direction,
      unread_count: input.bumpUnread ? 1 : 0,
      updated_at: now,
    })
    .select("id")
    .maybeSingle();
  if (error) {
    // Tabla 021 aún no aplicada: no bloquea Fase 1.
    if (/whatsapp_conversations|schema cache|does not exist/i.test(error.message)) return null;
    throw new Error(error.message);
  }
  return data?.id ? String(data.id) : null;
}

export async function insertWhatsAppMessage(
  tenantId: string,
  input: {
    waMessageId: string;
    direction: "inbound" | "outbound";
    phone: string;
    contactName?: string;
    body: string;
    messageType?: string;
    deliveryStatus?: string;
    deliveryDetail?: string;
    createdBy?: string;
  },
): Promise<string | null> {
  const supabase = createAdminSupabase();
  const isStatus = (input.messageType ?? "text") === "status";
  const conversationId = isStatus
    ? null
    : await upsertWhatsAppConversation(tenantId, {
        phone: input.phone,
        contactName: input.contactName,
        preview: input.body,
        direction: input.direction,
        bumpUnread: input.direction === "inbound",
      });

  const { error } = await supabase.from("whatsapp_messages").upsert(
    {
      tenant_id: tenantId,
      wa_message_id: input.waMessageId,
      direction: input.direction,
      phone: input.phone,
      contact_name: input.contactName ?? "",
      body: input.body,
      message_type: input.messageType ?? "text",
      delivery_status: input.deliveryStatus ?? (input.direction === "inbound" ? "received" : "sent"),
      delivery_detail: input.deliveryDetail ?? "",
      created_by: input.createdBy ?? "",
      ...(conversationId ? { conversation_id: conversationId } : {}),
    },
    { onConflict: "tenant_id,wa_message_id", ignoreDuplicates: true },
  );
  if (error && !/duplicate|unique/i.test(error.message)) {
    throw new Error(error.message);
  }
  const { data } = await supabase
    .from("whatsapp_messages")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("wa_message_id", input.waMessageId)
    .maybeSingle();
  return data?.id ? String(data.id) : null;
}

const DELIVERY_RANK: Record<string, number> = {
  sent: 1,
  delivered: 2,
  read: 3,
  failed: 4,
};

export async function updateWhatsAppDelivery(
  tenantId: string,
  waMessageId: string,
  status: string,
  detail = "",
): Promise<boolean> {
  const supabase = createAdminSupabase();
  const { data: existing } = await supabase
    .from("whatsapp_messages")
    .select("id, delivery_status")
    .eq("tenant_id", tenantId)
    .eq("wa_message_id", waMessageId)
    .maybeSingle();
  if (!existing?.id) return false;

  const current = String(existing.delivery_status || "");
  const nextRank = DELIVERY_RANK[status] ?? 0;
  const currentRank = DELIVERY_RANK[current] ?? 0;
  // No degradar (ej. read → delivered). failed siempre gana.
  if (status !== "failed" && nextRank > 0 && currentRank > nextRank) {
    return true;
  }

  const { error } = await supabase
    .from("whatsapp_messages")
    .update({
      delivery_status: status,
      delivery_detail: detail.slice(0, 400),
    })
    .eq("id", existing.id);
  if (error) throw new Error(error.message);
  return true;
}