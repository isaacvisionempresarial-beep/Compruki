import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";

export type PanelInboxAlertsPulseTickArgs = {
  cancelled: () => boolean;
  pathname: string;
  prevUnread: MutableRefObject<number | null>;
  primed: MutableRefObject<boolean>;
  setToast: Dispatch<SetStateAction<PanelInboxPulseLatest | null>>;
};
