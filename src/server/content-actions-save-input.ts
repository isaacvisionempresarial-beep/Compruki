import type { ContentChannel } from "@/server/agent-content";

export function parseSaveContentDraftInput(formData: FormData, access: { user: { id: string }; actorName: string }) {
  const field = (name: string) => String(formData.get(name) ?? "");
  return {
    sku: field("sku"), channel: field("channel") as ContentChannel, title: field("title"), body: field("body"), cta: field("cta"),
    source: (field("source").trim() === "openai" ? "openai" : "plantilla") as "openai" | "plantilla", createdBy: access.user.id, authorName: access.actorName,
  };
}
