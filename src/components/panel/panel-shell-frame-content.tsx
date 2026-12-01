import type { ReactNode } from "react";

export function PanelShellFrameContent({ children }: { children: ReactNode }) {
  return (
    <main id="contenido" tabIndex={-1} className="px-4 py-3 outline-none sm:px-6 lg:px-8">
      {children}
    </main>
  );
}