"use client";

import { PanelShellHeader } from "@/components/panel/panel-shell-header";
import { PanelShellSidebar } from "@/components/panel/panel-shell-nav";
import { PanelShellMobileOverlay } from "@/components/panel/panel-shell-mobile-overlay";
import { PanelShellFrameContent } from "@/components/panel/panel-shell-frame-content";
import type { PanelShellFrameProps } from "@/components/panel/panel-shell-frame-props";

export function PanelShellFrame({
  children,
  storeName,
  groups,
  open,
  menuRef,
  menuButtonRef,
  query,
  setQuery,
  setOpen,
  initials,
  actorName,
  roleLabel,
}: PanelShellFrameProps) {
  return (
    <div className="min-h-dvh bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] lg:block">
        <PanelShellSidebar storeName={storeName} groups={groups} />
      </aside>

      <PanelShellMobileOverlay
        open={open}
        menuRef={menuRef}
        storeName={storeName}
        groups={groups}
        onCloseMenu={() => setOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <PanelShellHeader
          menuButtonRef={menuButtonRef}
          open={open}
          onOpenMenu={() => setOpen(true)}
          query={query}
          onQueryChange={setQuery}
          storeName={storeName}
          initials={initials}
          actorName={actorName}
          roleLabel={roleLabel}
        />
        <PanelShellFrameContent>{children}</PanelShellFrameContent>
      </div>
    </div>
  );
}