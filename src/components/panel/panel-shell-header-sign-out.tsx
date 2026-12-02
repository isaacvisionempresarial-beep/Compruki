import { Icon } from "@/components/icons";
import { signOut } from "@/server/auth";

export function PanelShellHeaderSignOut() {
  return (
    <form action={signOut} className="contents">
      <button type="submit" aria-label="Cerrar sesión" className="inline-flex h-9 items-center gap-2 rounded-[10px] px-2 text-sm font-semibold text-ink hover:bg-subtle">
        <Icon name="logout" className="h-5 w-5" />
        <span className="hidden min-[1200px]:inline">Salir</span>
      </button>
    </form>
  );
}
