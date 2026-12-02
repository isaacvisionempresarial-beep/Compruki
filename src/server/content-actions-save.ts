"use server";
import { saveContentDraft } from "@/server/agent-content";
import { parseSaveContentDraftInput } from "@/server/content-actions-save-input";
import { saveDraftOutcome } from "@/server/content-actions-save-outcome";
import type { SaveDraftState } from "@/server/content-actions-types";
type Access = { user: { id: string }; actorName: string };
export async function runSaveContentDraftAction(access: Access, formData: FormData): Promise<SaveDraftState> {
  const input = parseSaveContentDraftInput(formData, access);
  return saveDraftOutcome(input, await saveContentDraft(input), { createdBy: access.user.id, actorName: access.actorName });
}
