import Link from "next/link";

export function StoreShellHeaderAccountLink({ accountLabel }: { accountLabel?: string | null }) {
  return (
    <Link
      href="/tienda/cuenta"
      target="_self"
      title={accountLabel ? `Sesión de ${accountLabel}. Ver cuenta. No cobra.` : "Entrar o ver tu cuenta. No cobra."}
      aria-label={accountLabel ? `Cuenta, ${accountLabel}` : "Cuenta"}
      className="inline-flex h-10 max-w-[9.5rem] items-center gap-1.5 rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card sm:max-w-[12rem]"
    >
      {accountLabel ? (
        <>
          <span className="hidden text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase sm:inline">
            Sesión
          </span>
          <span className="truncate">{accountLabel}</span>
        </>
      ) : (
        "Cuenta"
      )}
    </Link>
  );
}
