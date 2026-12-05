import { createAdminSupabase } from "@/lib/supabase/admin";
import { appendFollowupNoteEntry, removeFollowupNoteEntry } from "@/lib/followup-notes";
import { getPilotTenantId } from "@/server/tenant";

async function loadFollowupNote(id: string) {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("followup_tasks")
    .select("id, note")
    .eq("tenant_id", tenantId)
    .eq("id", id)
    .maybeSingle();
  if (error) return { error: error.message, tenantId, supabase, data: null as null };
  if (!data?.id) return { error: "No encontré ese seguimiento.", tenantId, supabase, data: null as null };
  return { error: null as string | null, tenantId, supabase, data };
}

export async function appendFollowupNote(input: {
  id: string;
  text: string;
  createdBy: string;
}): Promise<{ error: string | null; count?: number }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  try {
    const loaded = await loadFollowupNote(id);
    if (loaded.error || !loaded.data) return { error: loaded.error ?? "No encontré ese seguimiento." };
    const built = appendFollowupNoteEntry(String(loaded.data.note ?? ""), input.text, input.createdBy);
    if (built.error) return { error: built.error };
    const updated = await loaded.supabase
      .from("followup_tasks")
      .update({ note: built.next })
      .eq("tenant_id", loaded.tenantId)
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (updated.error) return { error: updated.error.message };
    if (!updated.data?.id) return { error: "No se pudo guardar la nota." };
    return { error: null, count: built.count };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar la nota." };
  }
}

export async function removeFollowupNote(input: {
  id: string;
  noteId: string;
}): Promise<{ error: string | null; count?: number }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  try {
    const loaded = await loadFollowupNote(id);
    if (loaded.error || !loaded.data) return { error: loaded.error ?? "No encontré ese seguimiento." };
    const built = removeFollowupNoteEntry(String(loaded.data.note ?? ""), input.noteId);
    if (built.error) return { error: built.error };
    const updated = await loaded.supabase
      .from("followup_tasks")
      .update({ note: built.next })
      .eq("tenant_id", loaded.tenantId)
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (updated.error) return { error: updated.error.message };
    if (!updated.data?.id) return { error: "No se pudo eliminar la nota." };
    return { error: null, count: built.count };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo eliminar la nota." };
  }
}
