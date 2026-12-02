"use client";

import { CampaignLinkFullNav } from "@/components/panel/catalog-campaign-link-full-nav";
import { CampaignLinkFullCopyStatus } from "@/components/panel/catalog-campaign-link-full-copy-status";
import type { CampaignLinkFullLayoutProps } from "@/components/panel/catalog-campaign-link-full-props";

export function CampaignLinkFullLayout({ product, path, copied, onCopy }: CampaignLinkFullLayoutProps) {
  return (
    <div className="mt-1">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Campaña</p><p className="mt-0.5 text-sm font-semibold">Enlace de campaña</p>
      <p className="mt-1 text-xs leading-5 break-all text-muted" title={path}>{path}</p>{product.available ? null : <p className="text-xs leading-5 text-warning">La página se abre, pero ahora no se puede pedir.</p>}
      <CampaignLinkFullNav product={product} path={path} copied={copied} onCopy={onCopy} />
      <CampaignLinkFullCopyStatus copied={copied} />
    </div>
  );
}
