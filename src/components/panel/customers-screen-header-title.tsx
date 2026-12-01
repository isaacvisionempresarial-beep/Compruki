"use client";

import Link from "next/link";

export function CustomersScreenHeaderTitle({
  openCount,
  canOpenInbox,
}: {
  openCount: number;
  canOpenInbox: boolean;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <h1 className="mt-0.5 text-xl leading-6 font-extrabold tracking-tight">CRM · Pipeline</h1>
      <p className="mt-0.5 text-[11px] text-muted">
        {openCount} abiertos · Lead → Postventa
        {canOpenInbox ? (
          <>
            {" · "}
            <Link href="/panel/inbox" className="font-semibold text-accent-strong hover:underline">
              Inbox
            </Link>
          </>
        ) : null}
      </p>
    </div>
  );
}