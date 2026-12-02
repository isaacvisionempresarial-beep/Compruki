import Link from "next/link";

export function AccountOrdersEmpty() {
  return (
    <div className="mt-3 rounded-[12px] border border-dashed border-line bg-canvas/80 px-3 py-6 text-center"><p className="text-sm font-semibold">Todavía no hay pedidos</p>
      <p className="mt-1 text-xs leading-5 text-muted">Cuando confirmes uno, aparece aquí con su estado.</p>
      <Link href="/tienda" className="mt-3 inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle">Ver tienda</Link>
    </div>
  );
}
