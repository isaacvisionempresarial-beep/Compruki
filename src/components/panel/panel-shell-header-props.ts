import type { RefObject } from "react";

export type PanelShellHeaderProps = {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  open: boolean;
  onOpenMenu: () => void;
  query: string;
  onQueryChange: (value: string) => void;
  storeName: string;
  initials: string;
  actorName: string;
  roleLabel: string;
};