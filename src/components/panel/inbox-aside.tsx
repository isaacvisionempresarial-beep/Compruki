"use client";

import { FOLLOWUP_OPEN_STAGES, followupStageLabel } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { formatRelativeShort, formatWindowLeft } from "@/lib/format";
import {
  inboxBtn as btn,
  inboxBtnIconDark as btnIconDark,
  inboxCtrl as ctrl,
  isCrmNavFilter,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxConversationAside({
  activeId,
  mobilePane,
  openAction,
  opening,
  query,
  setQuery,
  panelQuery,
  filter,
  navigateInboxFilter,
  filterCounts,
  stageFilter,
  setStageFilter,
  unreadTotal,
  readAction,
  markingRead,
  visible,
  conversations,
  crmById,
  nowTick,
  openConversation,
  assigneeName,
}: {
  activeId: string | null;
  mobilePane: "list" | "thread";
  openAction: (payload: FormData) => void;
  opening: boolean;
  query: string;
  setQuery: (value: string) => void;
  panelQuery: string;
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
  stageFilter: InboxStageFilter;
  setStageFilter: (value: InboxStageFilter) => void;
  unreadTotal: number;
  readAction: (payload: FormData) => void;
  markingRead: boolean;
  visible: InboxConversation[];
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
}) {
  return (
<aside
  className={cx(
    "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
    activeId && mobilePane === "thread" ? "hidden lg:flex" : "flex",
  )}
>
  <div className="shrink-0 space-y-1 border-b border-line p-1.5">
    <form action={openAction} className="flex items-center gap-1">
      <input
        name="phone"
        required
        placeholder="Celular"
        aria-label="Celular"
        className={cx(ctrl, "min-w-0 flex-1")}
      />
      <input type="hidden" name="contactName" value="" />
      <button
        type="submit"
        disabled={opening}
        className={btnIconDark}
        title="Abrir chat"
        aria-label="Abrir chat"
      >
        {opening ? "…" : "+"}
      </button>
    </form>
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder={panelQuery.trim() ? `Buscar… (${panelQuery.trim()})` : "Buscar…"}
      aria-label="Buscar conversaciones"
      title={
        panelQuery.trim()
          ? "Busca en esta lista; la búsqueda del panel también filtra"
          : "Buscar por nombre, celular o mensaje"
      }
      className={cx(ctrl, "w-full")}
    />
    {(
      [
        {
          label: "Chat",
          items: [
            ["all", "Todos", "Todos"],
            ["mine", "Míos", "Míos"],
            ["unassigned", "Libres", "Sin asignar"],
            ["unread", "Nuevos", "No leídos"],
            ["awaiting", "Resp.", "Por responder"],
            ["urgent", "<2h", "Ventana por cerrar (<2 h)"],
            ["template", "Plant.", "Ventana cerrada — solo plantilla Meta"],
            ["bot", "Bot", "Handoff bot o escalado a CRM (sin humano)"],
          ],
        },
        {
          label: "CRM",
          items: [
            ["crm", "CRM", "Con seguimiento CRM abierto"],
            ["overdue", "Venc.", "Seguimiento CRM vencido"],
            ["crmtoday", "Hoy", "Seguimiento CRM vence hoy"],
            ["crmhigh", "Alta", "Seguimiento CRM prioridad alta"],
            ["crmmine", "Míos", "Seguimiento CRM asignado a mí"],
          ],
        },
      ] as const
    ).map((group) => (
      <div key={group.label} className="space-y-0.5">
        <p className="px-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
          {group.label}
        </p>
        <div
          className={cx(
            "grid gap-0.5",
            group.label === "Chat" ? "grid-cols-4" : "grid-cols-5",
          )}
          role="tablist"
          aria-label={`Filtro ${group.label}`}
        >
          {group.items.map(([id, label, title]) => {
            const count = filterCounts[id];
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => navigateInboxFilter(id)}
                title={count > 0 ? `${title} (${count})` : title}
                className={cx(
                  "flex h-7 min-w-0 flex-col items-center justify-center rounded-[5px] px-0.5 leading-none",
                  filter === id
                    ? id === "urgent" || id === "overdue"
                      ? "bg-danger text-canvas"
                      : id === "template" || id === "bot" || isCrmNavFilter(id)
                        ? "bg-warning text-canvas"
                        : "bg-ink text-canvas"
                    : id === "urgent" && count > 0
                      ? "bg-danger-tint text-danger"
                      : id === "overdue" && count > 0
                        ? "bg-danger-tint text-danger"
                        : (id === "template" || id === "bot" || isCrmNavFilter(id)) &&
                            count > 0
                          ? "bg-warning-tint text-warning"
                          : "bg-subtle text-muted hover:text-ink",
                )}
              >
                <span className="max-w-full truncate text-[9px] font-semibold">{label}</span>
                {count > 0 ? (
                  <span
                    className={cx(
                      "text-[8px] font-bold tabular-nums",
                      filter === id ? "text-canvas/80" : "opacity-80",
                    )}
                  >
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    ))}
    <select
      aria-label="Filtrar por etapa"
      value={stageFilter}
      onChange={(event) => setStageFilter(event.target.value as InboxStageFilter)}
      className={cx(ctrl, "w-full")}
    >
      <option value="all">Todas las etapas</option>
      {FOLLOWUP_OPEN_STAGES.map((stage) => (
        <option key={stage.id} value={stage.id}>
          {stage.label}
        </option>
      ))}
    </select>
    {unreadTotal > 0 ? (
      <form action={readAction}>
        <button type="submit" disabled={markingRead} className={cx(btn, "w-full")}>
          {markingRead ? "…" : `Leídos (${unreadTotal})`}
        </button>
      </form>
    ) : null}
  </div>

  <ul className="min-h-0 flex-1 overflow-y-auto">
    {visible.length === 0 ? (
      <li className="px-2.5 py-3 text-[11px] text-muted">
        {conversations.length === 0 ? "Sin chats." : "Nada con esa búsqueda/filtro."}
      </li>
    ) : (
      visible.map((item) => {
        const awaiting =
          item.lastDirection === "inbound" && item.status !== "closed";
        const windowLeft =
          awaiting && item.lastMessageAt
            ? formatWindowLeft(item.lastMessageAt, nowTick)
            : null;
        const crmChip = crmById[item.id];
        return (
          <li key={item.id} className="border-b border-line/80 last:border-0">
              <button
                type="button"
                title={
                  !item.assignedTo
                    ? "Abrir y asignarme si está libre"
                    : "Abrir conversación"
                }
                onClick={() => openConversation(item.id, { claimIfFree: true })}
                className={cx(
                  "w-full border-l-2 px-2.5 py-1.5 text-left hover:bg-subtle",
                  item.id === activeId
                    ? "border-l-accent bg-accent-tint/45"
                    : awaiting
                      ? windowLeft?.urgent
                        ? "border-l-danger bg-danger-tint/30"
                        : "border-l-warning bg-warning-tint/40"
                      : "border-l-transparent",
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-[13px] font-semibold text-ink">
                    {item.contactName || item.phone}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {item.botQueue ? (
                      <span
                        className="rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning"
                        title={
                          item.botQueue === "escalated"
                            ? "Bot escaló a CRM — tomar chat"
                            : "Bot en handoff — tomar chat"
                        }
                      >
                        {item.botQueue === "escalated" ? "Escalado" : "Handoff"}
                      </span>
                    ) : null}
                    {crmChip ? (
                      <span
                        className={cx(
                          "rounded-[4px] px-1 text-[9px] font-bold",
                          crmChip.overdue
                            ? "bg-danger-tint text-danger"
                            : crmChip.high
                              ? "bg-warning-tint text-warning"
                              : "bg-subtle text-muted",
                        )}
                        title={[
                          "CRM",
                          crmChip.stageLabel,
                          crmChip.dueLabel,
                          crmChip.high ? "alta" : "",
                          crmChip.orderNumber,
                          crmChip.openCount > 1 ? `+${crmChip.openCount - 1}` : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      >
                        {crmChip.overdue
                          ? "vencido"
                          : crmChip.dueToday
                            ? "hoy"
                            : crmChip.high
                              ? "alta"
                              : "CRM"}
                      </span>
                    ) : null}
                    {awaiting && item.id !== activeId ? (
                      <span
                        className={cx(
                          "rounded-[4px] px-1 text-[9px] font-bold",
                          windowLeft?.urgent
                            ? "bg-danger-tint text-danger"
                            : "bg-warning-tint text-warning",
                        )}
                        title={
                          windowLeft
                            ? `Ventana 24 h: ${windowLeft.label}`
                            : "Por responder"
                        }
                      >
                        {windowLeft ? windowLeft.label : "Resp."}
                      </span>
                    ) : null}
                    {item.unreadCount > 0 ? (
                      <span className="rounded-full bg-accent px-1 text-[10px] font-bold text-primary-dark">
                        {item.unreadCount}
                      </span>
                    ) : null}
                    {item.lastMessageAt ? (
                      <span
                        className="text-[9px] font-semibold text-muted tabular-nums"
                        title={item.lastMessageAt}
                      >
                        {formatRelativeShort(item.lastMessageAt, nowTick)}
                      </span>
                    ) : null}
                  </span>
                </div>
                <p
                  className="truncate text-[11px] leading-4 text-muted"
                  title={
                    crmChip?.note?.trim()
                      ? `CRM: ${crmChip.note.trim()}`
                      : item.lastMessagePreview ||
                        (crmChip ? "CRM · sin chat reciente" : undefined)
                  }
                >
                  {crmChip?.note?.trim()
                    ? crmChip.note.trim()
                    : item.lastMessagePreview ||
                      (crmChip ? "CRM · sin chat reciente" : "—")}
                </p>
                <p className="truncate text-[9px] font-semibold tracking-wide text-muted uppercase">
                  {followupStageLabel(item.pipelineStage)} · {assigneeName(item.assignedTo)}
                  {crmChip ? ` · ${crmChip.stageLabel}` : ""}
                  {crmChip?.dueLabel ? ` · ${crmChip.dueLabel}` : ""}
                </p>
              </button>
          </li>
        );
      })
    )}
  </ul>
</aside>
  );
}
