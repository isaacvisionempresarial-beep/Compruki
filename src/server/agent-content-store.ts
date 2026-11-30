import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  type ContentChannel,
  type ContentDraftSource,
  type DraftReviewStatus,
  type SavedContentDraft,
} from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";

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

export async function listContentDrafts(sku?: string, limit = 12): Promise<SavedContentDraft[]> {
  try {
    const rows = await loadDraftRows({ sku, limit });
    return rows.map((row) => mapSavedDraft(row));
  } catch {
    return [];
  }
}

export async function listPendingContentDrafts(limit = 8): Promise<SavedContentDraft[]> {
  try {
    const rows = await loadDraftRows({ pendingOnly: true, limit });
    return rows.map((row) => mapSavedDraft(row));
  } catch {
    return [];
  }
}

const DRAFT_LIST_COLUMNS =
  "id, product_sku, channel, title, body, cta, source, review_status, reviewed_by, reviewed_at, author_name, created_at";
const DRAFT_LIST_COLUMNS_WITHOUT_AUTHOR =
  "id, product_sku, channel, title, body, cta, source, review_status, reviewed_by, reviewed_at, created_at";
const DRAFT_LIST_COLUMNS_WITHOUT_REVIEWER =
  "id, product_sku, channel, title, body, cta, source, review_status, created_at";

async function loadDraftRows(options: { sku?: string; pendingOnly?: boolean; limit: number }) {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const columnSets = [DRAFT_LIST_COLUMNS, DRAFT_LIST_COLUMNS_WITHOUT_AUTHOR, DRAFT_LIST_COLUMNS_WITHOUT_REVIEWER];

  for (const columns of columnSets) {
    let query = supabase
      .from("content_drafts")
      .select(columns)
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(options.limit);
    if (options.pendingOnly) query = query.eq("review_status", "pending");
    if (options.sku?.trim()) query = query.eq("product_sku", options.sku.trim().toUpperCase());
    const { data, error } = await query;
    if (!error) return (data ?? []) as unknown as DraftListRow[];
    if (!isOptionalDraftColumn(error.message)) return [];
  }

  return [];
}

type DraftListRow = {
  id: unknown;
  product_sku: unknown;
  channel: unknown;
  title: unknown;
  body: unknown;
  cta: unknown;
  source?: unknown;
  created_at: unknown;
  review_status?: unknown;
  reviewed_by?: unknown;
  reviewed_at?: unknown;
  author_name?: unknown;
};

function mapSavedDraft(row: DraftListRow): SavedContentDraft {
  return {
    id: String(row.id),
    productSku: String(row.product_sku),
    channel: row.channel as ContentChannel,
    title: String(row.title ?? ""),
    body: String(row.body ?? ""),
    cta: String(row.cta ?? ""),
    source: row.source === "openai" ? "openai" : "plantilla",
    createdAt: String(row.created_at),
    reviewStatus: mapReviewStatus(row.review_status),
    reviewedBy: typeof row.reviewed_by === "string" && row.reviewed_by.trim() ? row.reviewed_by.trim() : null,
    reviewedAt: typeof row.reviewed_at === "string" && row.reviewed_at ? row.reviewed_at : null,
    authorName: typeof row.author_name === "string" && row.author_name.trim() ? row.author_name.trim() : null,
  };
}

function isOptionalDraftColumn(message: string) {
  return message.includes("author_name") || message.includes("reviewed_by") || message.includes("reviewed_at");
}

function mapReviewStatus(value: unknown): DraftReviewStatus {
  if (value === "approved" || value === "rejected" || value === "pending") return value;
  return "pending";
}


