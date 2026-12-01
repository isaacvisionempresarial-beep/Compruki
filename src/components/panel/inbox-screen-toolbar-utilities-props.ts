import type { Dispatch, SetStateAction } from "react";

export type InboxScreenToolbarUtilitiesProps = {
  chimeMuted: boolean;
  setChimeMuted: Dispatch<SetStateAction<boolean>>;
  notifyOffer: boolean;
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
};