"use client";

import { followupStageLabel } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { formatRelativeShort, formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxAsideListItem({
  item,
  activeId,
  crmChip,
  nowTick,
  openConversation,
  assigneeName,
}: {
  item: InboxConversation;
  activeId: string | null;
  crmChip: PhoneFollowupChip | undefined;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
}) {
  const awaiting = item.lastDirection === "inbound" && item.status !== "closed";
  const windowLeft =
    awaiting && item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;

  return (
    <li className="border-b border-line/80 last:border-0">
      <button
        type="button"
        title={!item.assignedTo ? "Abrir y asignarme si está libre" : "Abrir conversación"}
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
                  windowLeft?.urgent ? "bg-danger-tint text-danger" : "bg-warning-tint text-warning",
                )}
                title={windowLeft ? `Ventana 24 h: ${windowLeft.label}` : "Por responder"}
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
              : item.lastMessagePreview || (crmChip ? "CRM · sin chat reciente" : undefined)
          }
        >
          {crmChip?.note?.trim()
            ? crmChip.note.trim()
            : item.lastMessagePreview || (crmChip ? "CRM · sin chat reciente" : "—")}
        </p>
        <p className="truncate text-[9px] font-semibold tracking-wide text-muted uppercase">
          {followupStageLabel(item.pipelineStage)} · {assigneeName(item.assignedTo)}
          {crmChip ? ` · ${crmChip.stageLabel}` : ""}
          {crmChip?.dueLabel ? ` · ${crmChip.dueLabel}` : ""}
        </p>
      </button>
    </li>
  );
}