"use client";

import { cx } from "@/lib/cx";
import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";

const FILTER_GROUPS = [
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
] as const;

export function InboxAsideFilterTabs({
  filter,
  navigateInboxFilter,
  filterCounts,
}: {
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
}) {
  return (
    <>
      {FILTER_GROUPS.map((group) => (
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
    </>
  );
}