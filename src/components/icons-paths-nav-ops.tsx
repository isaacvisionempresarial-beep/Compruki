import type { ReactNode } from "react";
import type { IconName } from "@/components/icons-types";

export const NAV_OPS_PATHS: Pick<Record<IconName, ReactNode>, "chart" | "link" | "settings" | "logout"> = {
  chart: (
    <>
      <path d="M4 19.2h16" />
      <path d="M7.5 19.2v-5.2" />
      <path d="M12 19.2V7.6" />
      <path d="M16.5 19.2v-7.4" />
    </>
  ),
  link: (
    <>
      <path d="M10 13.2 13.8 9.4" />
      <path d="M9.2 16.2 7.6 17.8a3.1 3.1 0 0 1-4.4-4.4l2.4-2.4a3.1 3.1 0 0 1 4.4 0" />
      <path d="M14.8 7.8 16.4 6.2a3.1 3.1 0 0 1 4.4 4.4l-2.4 2.4a3.1 3.1 0 0 1-4.4 0" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.6v2.1M12 18.3v2.1M3.6 12h2.1M18.3 12h2.1M6.1 6.1l1.5 1.5M16.4 16.4l1.5 1.5M17.9 6.1l-1.5 1.5M7.6 16.4l-1.5 1.5" />
    </>
  ),
  logout: (
    <>
      <path d="M10 7.2V5.6A1.6 1.6 0 0 1 11.6 4h6.8A1.6 1.6 0 0 1 20 5.6v12.8a1.6 1.6 0 0 1-1.6 1.6h-6.8a1.6 1.6 0 0 1-1.6-1.6v-1.6" />
      <path d="M4 12h10" />
      <path d="M11.2 8.8 14.4 12l-3.2 3.2" />
    </>
  ),
};
