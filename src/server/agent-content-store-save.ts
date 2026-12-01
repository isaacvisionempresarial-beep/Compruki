import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  type ContentChannel,
  type ContentDraftSource,
  type SavedContentDraft,
} from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { mapReviewStatus } from "@/server/agent-content-store-map";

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
    const authorName = input.authorName?.trim().slice(0, 120) || null;
    const row = {
      tenant_id: tenantId,
      product_sku: facts.sku,
      channel,
      title: input.title.trim().slice(0, 200),
      body: input.body.trim().slice(0, 4000),
      cta: input.cta.trim().slice(0, 120),
      source,
      review_status: "pending",
      created_by: input.createdBy ?? null,
      ...(authorName ? { author_name: authorName } : {}),
    };
    let storedAuthor = authorName;
    let { data, error } = await supabase
      .from("content_drafts")
      .insert(row)
      .select("id, product_sku, channel, title, body, cta, source, review_status, created_at")
      .single();
    if (error && authorName && error.message.includes("author_name")) {
      storedAuthor = null;
      const withoutAuthor = {
        tenant_id: row.tenant_id,
        product_sku: row.product_sku,
        channel: row.channel,
        title: row.title,
        body: row.body,
        cta: row.cta,
        source: row.source,
        review_status: row.review_status,
        created_by: row.created_by,
      };
      ({ data, error } = await supabase
        .from("content_drafts")
        .insert(withoutAuthor)
        .select("id, product_sku, channel, title, body, cta, source, review_status, created_at")
        .single());
    }

    if (error || !data) {
      const message = error?.message ?? "No se pudo guardar el borrador.";
      return {
        error:
          message.includes("schema cache") || message.includes("does not exist")
            ? "Falta la tabla content_drafts. Ejecuta supabase/migrations/005_content_drafts.sql."
            : message.includes("review_status")
              ? "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql."
              : `No se pudo guardar: ${message}`,
        draft: null,
      };
    }

    return {
      error: null,
      draft: {
        id: String(data.id),
        productSku: String(data.product_sku),
        channel: data.channel as ContentChannel,
        title: String(data.title ?? ""),
        body: String(data.body ?? ""),
        cta: String(data.cta ?? ""),
        source: data.source === "openai" ? "openai" : "plantilla",
        createdAt: String(data.created_at),
        reviewStatus: mapReviewStatus(data.review_status),
        reviewedBy: null,
        reviewedAt: null,
        authorName: storedAuthor,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar el borrador.";
    return { error: message, draft: null };
  }
}