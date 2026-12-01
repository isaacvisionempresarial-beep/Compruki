import { PanelShellHeaderAccountNav } from "@/components/panel/panel-shell-header-account-nav";
import type { PanelShellHeaderAccountProps } from "@/components/panel/panel-shell-header-account-props";

export function PanelShellHeaderAccount({ storeName, initials, actorName, roleLabel }: PanelShellHeaderAccountProps) {
  return (
    <>
      <span className="hidden h-9 items-center rounded-[10px] border border-line bg-card px-3 text-xs font-semibold lg:inline-flex">
        COP $
      </span>
      <div className="hidden min-w-0 items-center gap-2 lg:flex">
        <span className="hidden h-9 max-w-40 items-center truncate rounded-[10px] border border-line bg-card px-3 text-xs font-semibold min-[1200px]:inline-flex">
          {storeName}
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-on-dark">
          {initials}
        </span>
        <span className="hidden leading-tight min-[1200px]:block">
          <span className="block text-sm font-semibold">{actorName}</span>
          <span className="block text-xs text-muted">{roleLabel}</span>
        </span>
      </div>
      <PanelShellHeaderAccountNav />
    </>
  );
}