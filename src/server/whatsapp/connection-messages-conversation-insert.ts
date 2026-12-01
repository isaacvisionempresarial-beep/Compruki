import { createAdminSupabase } from "@/lib/supabase/admin";

export async function insertWhatsAppConversation(
  tenantId: string,
  input: {
    phone: string;
    contactName?: string;
    preview: string;
    direction: "inbound" | "outbound";
    bumpUnread?: boolean;
  },
): Promise<string | null> {
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .insert({
      tenant_id: tenantId,
      phone: input.phone,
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
