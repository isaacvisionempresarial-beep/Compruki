import { createAdminSupabase } from "@/lib/supabase/admin";
import { transcribeAudio } from "@/server/openai-client";
import { loadCachedInboxMedia, prefetchInboxMediaFromMeta } from "@/server/whatsapp-inbox-media";

/** Si el inbound es nota de voz, baja el audio, lo transcribe y actualiza el body. Devuelve el texto hablado para el bot. */
export async function resolveInboundAudioBody(input: {
  tenantId: string;
  rowId: string | null;
  mediaId?: string;
  body: string;
}): Promise<string> {
  if (input.body !== "Nota de voz" || !input.rowId || !input.mediaId?.trim()) return input.body;
  await prefetchInboxMediaFromMeta(input.tenantId, input.rowId, input.mediaId);
  const cached = await loadCachedInboxMedia(input.tenantId, input.rowId);
  if (!cached) return input.body;
  const transcribed = await transcribeAudio({ bytes: cached.bytes, mimeType: cached.mimeType });
  if (!transcribed.ok) return input.body;
  const labeled = `Nota de voz · ${transcribed.text}`;
  const sb = createAdminSupabase();
  const updated = await sb
    .from("whatsapp_messages")
    .update({ body: labeled })
    .eq("id", input.rowId)
    .eq("tenant_id", input.tenantId)
    .select("conversation_id")
    .maybeSingle();
  const conversationId = updated.data?.conversation_id;
  if (conversationId) {
    await sb
      .from("whatsapp_conversations")
      .update({ last_message_preview: labeled })
      .eq("id", conversationId)
      .eq("tenant_id", input.tenantId);
  }
  return transcribed.text;
}