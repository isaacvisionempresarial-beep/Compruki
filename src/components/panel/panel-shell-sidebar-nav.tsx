"use client";

import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { cx } from "@/lib/cx";
import { PanelMenuLink } from "@/components/panel/panel-shell-menu-link";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function PanelShellSidebarNav({
  groups,
  onCloseMenu,
}: {
  groups: PanelNavGroup[];
  onCloseMenu?: () => void;
}) {
  const pathname = usePathname();

  return (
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
  );
}
