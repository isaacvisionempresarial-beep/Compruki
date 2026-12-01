import { Icon } from "@/components/icons";
import { PanelPushEnable } from "@/components/panel/panel-push-enable";
import { PanelMenuLink } from "@/components/panel/panel-shell-nav";
import { signOut } from "@/server/auth";

export function PanelShellHeaderAccountNav() {
  return (
    <>
      <nav aria-label="Cuenta" className="flex shrink-0 flex-wrap items-center gap-1">
        <PanelPushEnable compact />
        <PanelMenuLink
          href="/ingresar?modo=nueva-clave"
          className="inline-flex h-9 items-center rounded-[10px] px-2 text-sm font-semibold text-accent-strong hover:bg-subtle"
        >
          Clave
        </PanelMenuLink>
      </nav>
      <nav aria-label="Herramientas" className="flex shrink-0 flex-wrap items-center gap-1">
        <span className="sr-only">Herramientas</span>
        <form action={signOut} className="contents">
          <button
            type="submit"
            aria-label="Cerrar sesión"
            className="inline-flex h-9 items-center gap-2 rounded-[10px] px-2 text-sm font-semibold text-ink hover:bg-subtle"
          >
            <Icon name="logout" className="h-5 w-5" />
            <span className="hidden min-[1200px]:inline">Salir</span>
          </button>
        </form>
      </nav>
    </>
  );
}