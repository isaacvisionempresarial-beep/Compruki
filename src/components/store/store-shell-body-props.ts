import type { ReactNode } from "react";
import type { StoreIdentity } from "@/lib/store-identity";

export type StoreShellBodyProps = {
  children: ReactNode;
  identity: StoreIdentity | null;
  accountLabel: string | null;
  contactHref: string | null;
  productPage: boolean;
  showBenefits: boolean;
  shellWidth: string;
  ready: boolean;
  count: number;
  pathname: string;
  home: boolean;
  order: boolean;
  cart: boolean;
};
