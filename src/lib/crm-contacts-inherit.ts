import { normalizeFollowupStage } from "@/lib/crm-pipeline";

/** Al reasignar el chat: solo hereda CRM libre o del dueño anterior (no roba a otro). */
export function shouldInheritConversationAssignee(
  followupAssignedTo: string,
  previousConversationAssignee: string,
) {
  const current = followupAssignedTo.trim();
  return !current || current === previousConversationAssignee.trim();
}

/** Al cambiar etapa del chat: solo mueve CRM que seguía en la etapa anterior del chat. */
export function shouldInheritConversationStage(
  followupStage: string,
  previousConversationStage: string,
) {
  return (
    normalizeFollowupStage(followupStage) === normalizeFollowupStage(previousConversationStage)
  );
}

/** CRM → Inbox: el chat hereda assignee solo si está libre o era del dueño previo del seguimiento. */
export function shouldMirrorFollowupAssigneeToConversation(
  conversationAssignee: string,
  previousFollowupAssignee: string,
) {
  const chat = conversationAssignee.trim();
  return !chat || chat === previousFollowupAssignee.trim();
}

/** CRM → Inbox: el chat hereda etapa solo si aún espejaba la etapa previa del seguimiento. */
export function shouldMirrorFollowupStageToConversation(
  conversationStage: string,
  previousFollowupStage: string,
) {
  return (
    normalizeFollowupStage(conversationStage) === normalizeFollowupStage(previousFollowupStage)
  );
}