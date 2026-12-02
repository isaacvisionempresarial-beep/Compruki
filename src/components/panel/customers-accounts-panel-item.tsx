import type { RegisteredStoreAccount } from "@/server/customer-auth";

export function CustomersAccountsPanelItem({ account }: { account: RegisteredStoreAccount }) {
  return (
    <li className="flex flex-wrap justify-between gap-2 px-3 py-2">
      <div className="min-w-0"><p className="text-sm font-semibold">{account.displayName}</p><p className="truncate text-[11px] text-muted">{account.email}</p></div>
      <span className="text-[10px] font-bold tracking-wide text-muted uppercase">{account.orderCount > 0 ? `${account.orderCount} pedido(s)` : "Solo cuenta"}</span>
    </li>
  );
}
