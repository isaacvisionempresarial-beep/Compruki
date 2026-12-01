import type { CatalogProduct } from "@/lib/catalog";

export type CampaignLinkFullLayoutProps = {
  product: Pick<CatalogProduct, "title" | "available">;
  path: string;
  copied: "ok" | "fail" | null;
  onCopy: () => void;
};