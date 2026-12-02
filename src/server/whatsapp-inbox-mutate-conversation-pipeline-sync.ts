import { syncOpenFollowupsFromConversation } from "@/server/followups"; export async function pipelineSyncWarning(input: Parameters<typeof syncOpenFollowupsFromConversation>[0]): Promise<string | null> {
  const sync = await syncOpenFollowupsFromConversation(input);   return sync.error ? "Chat actualizado; no se pudo espejar la etapa al CRM." : null; }
