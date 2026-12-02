import type { StoreIdentity } from "@/lib/store-identity"; export type StoreShellHeaderProps = {
  identity?: StoreIdentity | null; accountLabel?: string | null; contactHref: string | null; productPage: boolean;
  showBenefits: boolean; shellWidth: string; ready: boolean; count: number;
};
