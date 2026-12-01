"use client";

export function SyncQueueWaitingEnqueue({ orderId, queueAction, queuePending }: { orderId: string; queueAction: (payload: FormData) => void; queuePending: boolean }) {
  return (
    <form action={queueAction} className="contents">
      <input type="hidden" name="orderId" value={orderId} />
      <nav aria-label="Línea" className="flex flex-wrap items-center gap-2"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
        <button type="submit" disabled={queuePending} title="Dejarlo en cola no lo envía a Dropi ni cobra. El total guardado no cambia." className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-canvas ${queuePending ? "cursor-wait opacity-70" : ""}`}>
          {queuePending ? "Dejando…" : "Dejar en cola"}
        </button>
      </nav>
    </form>
  );
}
