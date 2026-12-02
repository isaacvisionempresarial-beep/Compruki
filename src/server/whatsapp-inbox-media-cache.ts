import { createAdminSupabase } from "@/lib/supabase/admin";

export const WHATSAPP_INBOX_MEDIA_BUCKET = "whatsapp-inbox-media";

const inboxMediaKey = (tenantId: string, messageId: string) => `${tenantId}/inbox/${messageId}`;
const mediaBucket = () => createAdminSupabase().storage.from(WHATSAPP_INBOX_MEDIA_BUCKET);

export async function loadCachedInboxMedia(tenantId: string, messageId: string): Promise<{ bytes: ArrayBuffer; mimeType: string } | null> {
  try {
    const { data, error } = await mediaBucket().download(inboxMediaKey(tenantId, messageId));
    return error || !data ? null : { bytes: await data.arrayBuffer(), mimeType: data.type || "application/octet-stream" };
  } catch { return null; }
}

export async function saveCachedInboxMedia(tenantId: string, messageId: string, bytes: ArrayBuffer, mimeType: string) {
  try { return !(await mediaBucket().upload(inboxMediaKey(tenantId, messageId), bytes, { contentType: mimeType.trim() || "application/octet-stream", upsert: true })).error; } catch { return false; }
}
