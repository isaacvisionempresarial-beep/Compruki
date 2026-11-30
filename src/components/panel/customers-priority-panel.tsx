import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
  type BoardFilter,
} from "@/components/panel/customers-screen-shared";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import {
  createSuggestedFollowupAction,
  prioritizeFollowupsAction,
} from "@/server/followup-actions";

export function CustomersPriorityPanel({
  priority,
  ag07Enabled,
  tableReady,
  boardFilter,
  canOpenInbox,
}: {
  priority: AgentPriority | null;
  ag07Enabled: boolean;
  tableReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="prioridad">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">AG-07</p>
          <h2 id="prioridad" className="mt-0.5 text-sm font-bold">
            Priorizar
          </h2>
        </div>
        <form action={prioritizeFollowupsAction}>
          <button type="submit" disabled={!ag07Enabled} className={btnPrimary}>
            Priorizar
          </button>
        </form>
      </div>
      {priority ? (
        <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            Fuente: {priority.via === "openai" ? "OpenAI" : "plantilla"}
          </p>
          {priority.suggestions.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Sin sugerencias.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {priority.suggestions.map((item) => (
                <li
                  key={`${item.orderNumber}-${item.reason}`}
                  className="rounded-[10px] border border-line bg-canvas px-3 py-2"
                >
                  <p className="text-sm font-semibold">
                    {item.customerName} · {item.orderNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{item.reason}</p>
                  <form action={createSuggestedFollowupAction} className="mt-2 flex flex-wrap gap-1.5">
                    {boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null}
                    <input type="hidden" name="phone" value={item.phone} />
                    <input type="hidden" name="customerName" value={item.customerName} />
                    <input type="hidden" name="orderNumber" value={item.orderNumber} />
                    <input type="hidden" name="note" value={item.reason} />
                    <input type="hidden" name="stage" value="nuevo" />
                    <button type="submit" disabled={!tableReady} className={btn}>
                      Guardar en Lead
                    </button>
                    {item.phone && canOpenInbox ? (
                      <Link
                        href={`/panel/inbox?phone=${encodeURIComponent(item.phone)}&name=${encodeURIComponent(item.customerName)}`}
                        className={btn}
                      >
                        Inbox
                      </Link>
                    ) : null}
                    <Link href={orderFocusHref(item.orderNumber)} className={btn}>
                      Pedido
                    </Link>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </section>
  );
}
