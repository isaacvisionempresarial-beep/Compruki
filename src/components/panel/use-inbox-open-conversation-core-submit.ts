import { startTransition } from "react";

type FormAction = (formData: FormData) => void;

export function submitOpenConversation(conversationId: string, claim: boolean, actorUserId: string, selectAction: FormAction, assignAction: FormAction) {
  startTransition(() => {
    const selectFd = new FormData(); selectFd.set("conversationId", conversationId);
    selectAction(selectFd);
    if (!claim) return;
    const assignFd = new FormData(); assignFd.set("conversationId", conversationId); assignFd.set("assignedTo", actorUserId);
    assignAction(assignFd);
  });
}
