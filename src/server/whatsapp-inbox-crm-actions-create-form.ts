import { dueAtFromInboxPreset, readInboxFollowupPriority } from "@/server/whatsapp-inbox-crm-actions-shared";

export function readInboxFollowupForm(formData: FormData) {
  const get = (name: string, fallback = "") => String(formData.get(name) || fallback);
  const duePreset = get("duePreset").trim();
  return {
    note: get("note").trim() || "Seguimiento desde Inbox WhatsApp", duePreset,
    dueAt: dueAtFromInboxPreset(duePreset, get("dueAt").trim()),
    priority: readInboxFollowupPriority(get("priority", "normal")), assignSelf: get("assignSelf") === "1",
  };
}
