import type { ReactNode, RefObject } from "react";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav";

export type PanelShellFrameProps = {
  children: ReactNode;
  storeName: string;
  groups: PanelNavGroup[];
  open: boolean;
  menuRef: RefObject<HTMLDivElement | null>;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  query: string;
  setQuery: (value: string) => void;
  setOpen: (value: boolean) => void;
  initials: string;
  actorName: string;
  roleLabel: string;
};
