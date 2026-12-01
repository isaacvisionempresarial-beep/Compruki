import type { StoreIdentity } from "@/lib/store-identity";
import type { StoreIdentityState } from "@/server/store-identity";

export type StoreIdentityFormFieldsProps = {
  identity: StoreIdentity;
  state: StoreIdentityState;
  pending: boolean;
};