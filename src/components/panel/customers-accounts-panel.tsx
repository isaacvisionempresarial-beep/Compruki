import type { RegisteredStoreAccount } from "@/server/customer-auth";

export function CustomersAccountsPanel({ accounts }: { accounts: RegisteredStoreAccount[] }) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer text-sm font-semibold text-muted hover:text-ink">
        Cuentas registradas ({accounts.length})
      </summary>
      {accounts.length === 0 ? (
        <p className="mt-2 text-sm text-muted">Sin compradores registrados.</p>
      ) : (
        <ul className="mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
          {accounts.map((account) => (
            <li key={account.userId} className="flex flex-wrap justify-between gap-2 px-3 py-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold">{account.displayName}</p>
                <p className="truncate text-[11px] text-muted">{account.email}</p>
              </div>
              <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
                {account.orderCount > 0 ? `${account.orderCount} pedido(s)` : "Solo cuenta"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}