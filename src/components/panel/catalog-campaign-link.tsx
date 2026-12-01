"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import {
  CampaignLinkCompactLayout,
  CampaignLinkFullLayout,
} from "@/components/panel/catalog-campaign-link-layouts";
import { useCampaignLinkCopy } from "@/components/panel/use-campaign-link-copy";

export function CampaignLink({
  product,
  compact = false,
}: {
  product: Pick<CatalogProduct, "title" | "sku" | "published" | "available">;
  compact?: boolean;
}) {
  const path = campaignPath(product.sku);
  const { copied, copy } = useCampaignLinkCopy(path);

  if (!product.published) {
    if (compact) return null;
    return (
      <p className="mt-1 text-xs leading-5 text-muted">
        Sin publicar: no tiene enlace para una campaña. No cobra.
      </p>
    );
  }

  if (compact) {
    return <CampaignLinkCompactLayout product={product} path={path} copied={copied} onCopy={copy} />;
  }

  return <CampaignLinkFullLayout product={product} path={path} copied={copied} onCopy={copy} />;
}