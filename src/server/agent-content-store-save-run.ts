import { createAdminSupabase } from "@/lib/supabase/admin";
import type { SavedContentDraft } from "@/server/agent-content-types";
import { insertContentDraftRow } from "@/server/agent-content-store-save-insert";
import { mapInsertedContentDraft } from "@/server/agent-content-store-save-map";
import { contentDraftRow, type PersistContentDraftInput } from "@/server/agent-content-store-save-row";
export async function persistContentDraft(input: PersistContentDraftInput): Promise<{ error: string | null; draft: SavedContentDraft | null }> {
  try {
    const inserted = await insertContentDraftRow(createAdminSupabase(), await contentDraftRow(input));
    if (inserted.error || !inserted.data) return { error: inserted.error ?? "No se pudo guardar el borrador.", draft: null };
    return { error: null, draft: mapInsertedContentDraft(inserted.data as Record<string, unknown>, inserted.storedAuthor) };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo guardar el borrador.", draft: null }; }
}
