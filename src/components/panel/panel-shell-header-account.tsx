import { Icon } from "@/components/icons";
import { PanelPushEnable } from "@/components/panel/panel-push-enable";
import { PanelMenuLink } from "@/components/panel/panel-shell-nav";
import { signOut } from "@/server/auth";

export function PanelShellHeaderAccount({
  storeName,
  initials,
  actorName,
  roleLabel,
}: {
  storeName: string;
  initials: string;
  actorName: string;
  roleLabel: string;
}) {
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
