"use client";
import type { ReactNode } from "react";
import { StoreShellBody } from "@/components/store/store-shell-body";
import { useStoreShellState } from "@/components/store/use-store-shell-state";
import type { StoreIdentity } from "@/lib/store-identity";
export function StoreShell({ children, identity = null, accountLabel = null }: { children: ReactNode; identity?: StoreIdentity | null; /** Primer nombre o usuario si hay sesión de comprador. */ accountLabel?: string | null }) {
  const state = useStoreShellState(identity);
  return <StoreShellBody identity={identity} accountLabel={accountLabel} {...state}>{children}</StoreShellBody>;
}
