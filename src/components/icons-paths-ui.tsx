import type { ReactNode } from "react";
import type { IconName } from "@/components/icons-types";

export const UI_PATHS: Pick<
  Record<IconName, ReactNode>,
  "menu" | "close" | "check" | "search" | "spark" | "bag" | "sync" | "chat"
> = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M5 12.5 9.2 16.5 19 7.5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.2" />
      <path d="M16 16.2 20 20.2" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.5 13.6 8.4 18.5 10 13.6 11.6 12 16.5 10.4 11.6 5.5 10 10.4 8.4 12 3.5Z" />
      <path d="M18 14.2 18.7 16.3 20.8 17 18.7 17.7 18 19.8 17.3 17.7 15.2 17 17.3 16.3 18 14.2Z" />
    </>
  ),
  bag: (
    <>
      <path d="M6.2 8.2h11.6l-.8 11.2a1.4 1.4 0 0 1-1.4 1.3H8.4a1.4 1.4 0 0 1-1.4-1.3L6.2 8.2Z" />
      <path d="M9 8.2V6.8A3 3 0 0 1 12 3.8 3 3 0 0 1 15 6.8v1.4" />
    </>
  ),
  sync: (
    <>
      <path d="M20 8.2A8 8 0 0 0 6.5 6.2" />
      <path d="M4 4.4v4h4" />
      <path d="M4 15.8a8 8 0 0 0 13.5 2" />
      <path d="M20 19.6v-4h-4" />
    </>
  ),
  chat: (
    <>
      <path d="M5.2 5.2h13.6A1.6 1.6 0 0 1 20.4 6.8v8.2a1.6 1.6 0 0 1-1.6 1.6H10l-3.8 3.2V16.6H5.2A1.6 1.6 0 0 1 3.6 15V6.8A1.6 1.6 0 0 1 5.2 5.2Z" />
      <path d="M8 9.4h8M8 12.4h5.2" />
    </>
  ),
};
