import {
  type ContentChannel,
  type ContentDraftSource,
  type SavedContentDraft,
} from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { persistContentDraft } from "@/server/agent-content-store-save-run";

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

  return persistContentDraft({
    facts,
    channel,
    title: input.title,
    body: input.body,
    cta: input.cta,
    source,
    createdBy: input.createdBy,
    authorName: input.authorName,
  });
}
