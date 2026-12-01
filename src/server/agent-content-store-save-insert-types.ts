import type { ContentChannel, ContentDraftSource } from "@/server/agent-content-types";

export type ContentDraftInsertRow = {
  tenant_id: string;
  product_sku: string;
  channel: ContentChannel;
  title: string;
  body: string;
  cta: string;
  source: ContentDraftSource;
  review_status: string;
  created_by: string | null;
  author_name?: string;
};

export type ContentDraftInsertResult = {
  data: Record<string, unknown> | null;
  error: string | null;
  storedAuthor: string | null;
};
