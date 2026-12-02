import type { ReactNode } from "react";
import { PanelShell } from "@/components/panel/panel-shell";
import { panelMetadata } from "@/app/panel/layout-metadata";
import { loadPanelShellProps } from "@/app/panel/layout-shell-props";
export const metadata = panelMetadata;
export default async function PanelLayout({ children }: { children: ReactNode }) {
  const props = await loadPanelShellProps();
  return (
    <PanelShell {...props}>
      {children}
    </PanelShell>
  );
}
