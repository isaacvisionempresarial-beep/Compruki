import { PanelPushEnable } from "@/components/panel/panel-push-enable";
import { PanelMenuLink } from "@/components/panel/panel-shell-nav";
import { PanelShellHeaderSignOut } from "@/components/panel/panel-shell-header-sign-out";

export function PanelShellHeaderAccountNav() {
  return (
    <><nav aria-label="Cuenta" className="flex shrink-0 flex-wrap items-center gap-1"><PanelPushEnable compact /><PanelMenuLink href="/ingresar?modo=nueva-clave" className="inline-flex h-9 items-center rounded-[10px] px-2 text-sm font-semibold text-accent-strong hover:bg-subtle">Clave</PanelMenuLink></nav>
      <nav aria-label="Herramientas" className="flex shrink-0 flex-wrap items-center gap-1"><span className="sr-only">Herramientas</span>
        <PanelShellHeaderSignOut />
      </nav>
    </>
  );
}
