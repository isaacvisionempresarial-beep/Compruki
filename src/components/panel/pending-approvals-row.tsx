import Link from "next/link";
import { PendingApprovalRowBody } from "@/components/panel/pending-approvals-row-body";
import type { PendingApprovalRowProps } from "@/components/panel/pending-approvals-row-props";

export { PendingApprovalsReadinessBanners } from "@/components/panel/pending-approvals-readiness-banners";

export function PendingApprovalRow({ item, canApproveCatalog }: PendingApprovalRowProps) {
  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-2.5 text-sm">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="rounded-[8px] border border-line px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{item.kind}</span>
        {item.href ? <Link href={item.href} className="font-semibold text-accent-strong">{item.label}</Link> : <span className="font-semibold">{item.label}</span>}
      </div>
      <p className="mt-0.5 text-muted">{item.detail}</p>
      <PendingApprovalRowBody item={item} canApproveCatalog={canApproveCatalog} />
    </li>
  );
}
