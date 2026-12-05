"use client";
import { useState } from "react";
import type { CustomerOrderSummary } from "@/server/customer-orders";
import type { LoyaltyLedgerEntry, LoyaltySettings } from "@/lib/loyalty-types";
import { AccountScreenAuth } from "@/components/store/account-screen-auth";
import { AccountScreenSignedIn } from "@/components/store/account-screen-signed-in";
import type { AccountMode } from "@/components/store/account-screen-shared";

export function AccountScreen({
  nextPath,
  signedIn,
  displayName,
  email,
  phone,
  emailOrderUpdates,
  orders,
  loyalty,
  bootError,
  initialMode = "login",
}: {
  nextPath: string;
  signedIn: boolean;
  displayName?: string;
  email?: string;
  phone?: string;
  emailOrderUpdates?: boolean;
  orders?: CustomerOrderSummary[];
  loyalty?: { settings: LoyaltySettings; balance: number; entries: LoyaltyLedgerEntry[] } | null;
  bootError?: string | null;
  initialMode?: AccountMode;
}) {
  const [mode, setMode] = useState<AccountMode>(initialMode);
  if (signedIn) {
    return (
      <AccountScreenSignedIn
        displayName={displayName ?? ""}
        email={email ?? ""}
        phone={phone ?? ""}
        emailOrderUpdates={emailOrderUpdates !== false}
        orders={orders ?? []}
        loyalty={loyalty ?? null}
      />
    );
  }
  return <AccountScreenAuth nextPath={nextPath} mode={mode} setMode={setMode} bootError={bootError} />;
}
