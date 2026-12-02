"use client";
import { StoreShellHeaderRow } from "@/components/store/store-shell-header-row";
import type { StoreShellHeaderProps } from "@/components/store/store-shell-header-props";
export function StoreShellHeader(props: StoreShellHeaderProps) {
  return (
    <header className="store-chrome-in sticky top-0 z-20 border-b border-line/80 bg-card/80 backdrop-blur-md">
      <StoreShellHeaderRow {...props} />
    </header>
  );
}
