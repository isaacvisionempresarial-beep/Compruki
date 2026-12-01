import type { ReactNode } from "react";
import type { IconName } from "@/components/icons-types";
import { NAV_OPS_PATHS } from "@/components/icons-paths-nav-ops";

export const NAV_PATHS: Pick<
  Record<IconName, ReactNode>,
  "panel" | "orders" | "catalog" | "store" | "people" | "chart" | "link" | "settings" | "logout"
> = {
  panel: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  orders: (
    <>
      <path d="M7.2 3.8h6.6l4 4V19a1.6 1.6 0 0 1-1.6 1.6H7.2A1.6 1.6 0 0 1 5.6 19V5.4A1.6 1.6 0 0 1 7.2 3.8Z" />
      <path d="M13.5 3.9V8h4M8.2 12.2h7.2M8.2 15.6h4.8" />
    </>
  ),
  catalog: (
    <>
      <path d="M12.2 3.8 20.2 11.8 12.2 19.8 4.2 11.8V5.8a2 2 0 0 1 2-2h6Z" />
      <path d="M8.4 8.4h.01" />
    </>
  ),
  store: (
    <>
      <path d="M4 10.2 5.4 4.8h13.2L20 10.2" />
      <path d="M4 10.2h16V19a1.2 1.2 0 0 1-1.2 1.2H5.2A1.2 1.2 0 0 1 4 19v-8.8Z" />
      <path d="M9.2 20.2v-5.2h5.6v5.2" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="9" r="2.6" />
      <path d="M4.4 18.6c.5-2.5 2.2-3.8 4.6-3.8s4.1 1.3 4.6 3.8" />
      <circle cx="16.4" cy="9.4" r="2.1" />
      <path d="M15.2 14.9c1.7.2 3 1.2 3.6 3.7" />
    </>
  ),
  ...NAV_OPS_PATHS,
};
