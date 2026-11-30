import { createAdminSupabase } from "@/lib/supabase/admin";

export type InboxPulseLatest = {
  id: string;
  name: string;
  preview: string;
  at: string;
};

export type InboxPulse = {
  unread: number;
  latest: InboxPulseLatest | null;
};

function missingInbox(message: string) {
  return /whatsapp_conversations|schema cache|does not exist/i.test(message);
}

/** Pulso liviano para avisar en cualquier pantalla del panel. */
export async function getInboxPulse(tenantId: string): Promise<InboxPulse> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_conversations")
      .select("id, phone, contact_name, last_message_preview, last_message_at, unread_count")
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0)
      .order("last_message_at", { ascending: false })
      .limit(40);

    if (error) {
      if (missingInbox(error.message)) return { unread: 0, latest: null };
      return { unread: 0, latest: null };
    }
    if (!data?.length) return { unread: 0, latest: null };

    const unread = data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
    const top = data[0];
    return {
      unread,
      latest: {
        id: String(top.id),
        name: String(top.contact_name || top.phone || "WhatsApp"),
        preview: String(top.last_message_preview || "Nuevo mensaje").slice(0, 140),
        at: String(top.last_message_at || ""),
      },
    };
  } catch {
    return { unread: 0, latest: null };
  }
}
