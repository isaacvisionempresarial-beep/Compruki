import type { ReactNode } from "react";
import { SettingsPageIntro } from "@/app/panel/ajustes/page-intro";
import { SettingsToolsNav } from "@/components/panel/settings-tools-nav";
export function SettingsPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <SettingsPageIntro />
      {children}
      <SettingsToolsNav />
    </div>
  );
}
