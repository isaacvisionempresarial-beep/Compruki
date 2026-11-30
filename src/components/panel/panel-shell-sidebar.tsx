"use client";

import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Icon } from "@/components/icons";
import { cx } from "@/lib/cx";
import { PanelMenuLink } from "@/components/panel/panel-shell-menu-link";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function PanelShellSidebar({
  storeName,
  groups,
  onCloseMenu,
  showClose = false,
}: {
  storeName: string;
  groups: PanelNavGroup[];
  onCloseMenu?: () => void;
  showClose?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-dvh flex-col bg-primary-dark text-on-dark">
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3">
        <PanelMenuLink href="/panel" className="rounded-[10px]" onCloseMenu={onCloseMenu}>
          <BrandLogo onDark className="h-8 max-w-[11rem]" />
        </PanelMenuLink>
        {showClose ? (
          <button
            type="button"
            data-close
            className="grid h-10 w-10 place-items-center rounded-[10px] hover:bg-white/10"
            aria-label="Cerrar menú"
            onClick={onCloseMenu}
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav
        aria-label="Secciones del panel"
        className="panel-sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2"
      >
        {groups.map((group) => (
          <div key={group.id} className="mt-2.5 first:mt-0">
            <p className="px-3 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-on-dark-muted uppercase">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const itemPath = item.href.split("?")[0] || item.href;
                const active =
                  itemPath === "/panel" ? pathname === "/panel" : pathname.startsWith(itemPath);
                return (
                  <li key={item.id}>
                    <PanelMenuLink
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onCloseMenu={onCloseMenu}
                      className={
                        active
                          ? "flex h-9 items-center gap-2.5 rounded-[10px] bg-[#EEF2FA] px-3 text-sm font-semibold text-primary"
                          : "flex h-9 items-center gap-2.5 rounded-[10px] px-3 text-sm font-medium text-on-dark-muted hover:bg-white/10 hover:text-white"
                      }
                    >
                      <Icon name={item.icon} className={cx("h-4 w-4", active ? "text-accent-strong" : undefined)} />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cx(
                            "rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
                            active ? "bg-accent text-primary-dark" : "bg-coral text-on-dark",
                          )}
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      ) : null}
                    </PanelMenuLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 px-3 py-2">
        <p className="inline-flex max-w-full items-center gap-1.5 text-[10px] font-bold tracking-[0.06em] text-muted uppercase">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-muted" aria-hidden="true" />
          <span className="truncate">Dropi en pausa</span>
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-xs font-semibold leading-4">{storeName}</p>
          <PanelMenuLink
            href="/tienda"
            className="inline-flex h-7 shrink-0 items-center rounded-[8px] border border-white/15 bg-white/5 px-2 text-[11px] font-semibold text-on-dark hover:bg-white/10"
            onCloseMenu={onCloseMenu}
          >
            Abrir tienda
          </PanelMenuLink>
        </div>
      </div>
    </div>
  );
}