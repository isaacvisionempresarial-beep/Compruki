import type { RegisteredStoreAccount } from "@/server/customer-auth";
import { CustomersAccountsPanelItem } from "@/components/panel/customers-accounts-panel-item";

export function CustomersAccountsPanel({ accounts }: { accounts: RegisteredStoreAccount[] }) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer text-sm font-semibold text-muted hover:text-ink">Cuentas registradas ({accounts.length})</summary>
      {accounts.length === 0 ? <p className="mt-2 text-sm text-muted">Sin compradores registrados.</p> : (
        <ul className="mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
          {accounts.map((account) => <CustomersAccountsPanelItem key={account.userId} account={account} />)}
        </ul>
      )}
    </details>
  );
}
