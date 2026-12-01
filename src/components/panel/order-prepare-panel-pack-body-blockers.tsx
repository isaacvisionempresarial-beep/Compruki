import type { OrderPreparePack } from "@/server/agent-order-prepare";

export function OrderPreparePanelPackBodyBlockers({ pack }: { pack: OrderPreparePack }) {
  if (pack.blockers.length === 0) return null;

  return (
    <div>
      <p className="text-[10px] font-bold tracking-[0.08em] text-warning uppercase">Bloqueos</p>
      <ul className="mt-1 space-y-1 text-sm text-warning">
        {pack.blockers.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}