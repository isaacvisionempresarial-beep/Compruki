import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  type ContentChannel,
  type ContentDraftSource,
  type SavedContentDraft,
} from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { insertContentDraftRow } from "@/server/agent-content-store-save-insert";
import { mapInsertedContentDraft } from "@/server/agent-content-store-save-map";

/** AG-03 · save_content_draft */
export async function saveContentDraft(input: {
  sku: string;
  channel: ContentChannel;
  title: string;
  body: string;
  cta: string;
  source?: ContentDraftSource;
  createdBy?: string | null;
  authorName?: string | null;
}): Promise<{ error: string | null; draft: SavedContentDraft | null }> {
  const facts = await getProductFacts(input.sku);
  if (!facts) return { error: "No encontré ese producto en el catálogo local.", draft: null };

  const channel = input.channel;
  if (channel !== "ficha" && channel !== "anuncio" && channel !== "whatsapp") {
    return { error: "Canal no válido.", draft: null };
  }
  const source: ContentDraftSource = input.source === "openai" ? "openai" : "plantilla";

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const inserted = await insertContentDraftRow(supabase, {
      tenant_id: tenantId,
      product_sku: facts.sku,
      channel,
      title: input.title.trim().slice(0, 200),
      body: input.body.trim().slice(0, 4000),
      cta: input.cta.trim().slice(0, 120),
      source,
      review_status: "pending",
      created_by: input.createdBy ?? null,
      author_name: input.authorName?.trim().slice(0, 120) || undefined,
    });
    if (inserted.error || !inserted.data) {
      return { error: inserted.error ?? "No se pudo guardar el borrador.", draft: null };
    }

    return {
      error: null,
      draft: mapInsertedContentDraft(inserted.data as Record<string, unknown>, inserted.storedAuthor),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar el borrador.";
    return { error: message, draft: null };
  }
}
