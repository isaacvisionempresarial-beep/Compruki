"use client";

import type { ReactNode, RefObject } from "react";
import { PanelShellHeader } from "@/components/panel/panel-shell-header";
import { PanelShellSidebar, type PanelNavGroup } from "@/components/panel/panel-shell-nav";
import { PanelShellMobileOverlay } from "@/components/panel/panel-shell-mobile-overlay";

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
}: {
  children: ReactNode;
  storeName: string;
  groups: PanelNavGroup[];
  open: boolean;
  menuRef: RefObject<HTMLDivElement | null>;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  query: string;
  setQuery: (value: string) => void;
  setOpen: (value: boolean) => void;
  initials: string;
  actorName: string;
  roleLabel: string;
}) {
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
        <main id="contenido" tabIndex={-1} className="px-4 py-3 outline-none sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
