import type { ContentDraft } from "@/server/agent-content";

export type ContentCreatorDraftCardProps = {
  sku: string;
  draft: ContentDraft;
  enabled: boolean;
};