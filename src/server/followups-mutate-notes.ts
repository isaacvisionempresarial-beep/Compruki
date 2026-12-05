import { createAdminSupabase } from "@/lib/supabase/admin";
import { appendFollowupNoteEntry } from "@/lib/followup-notes";
import { getPilotTenantId } from "@/server/tenant";

export async function appendFollowupNote(input: {
  id: string;
  text: string;
  createdBy: string;
}): Promise<{ error: string | null; count?: number }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("followup_tasks")
      .select("id, note")
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .maybeSingle();
    if (error) return { error: error.message };
    if (!data?.id) return { error: "No encontré ese seguimiento." };
    const built = appendFollowupNoteEntry(String(data.note ?? ""), input.text, input.createdBy);
    if (built.error) return { error: built.error };
    const updated = await supabase
      .from("followup_tasks")
      .update({ note: built.next, updated_at: new Date().toISOString() })
      .eq("tenant_id", tenantId)
      .eq("id", id);
    if (updated.error) return { error: updated.error.message };
    return { error: null, count: built.count };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar la nota." };
  }
}
