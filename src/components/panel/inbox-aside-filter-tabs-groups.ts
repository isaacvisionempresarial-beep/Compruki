import type { InboxFilterId } from "@/lib/inbox-shared";

export type InboxAsideFilterTabItem = readonly [
  InboxFilterId,
  string,
  string,
];

export type InboxAsideFilterGroup = {
  label: "Chat" | "CRM";
  items: readonly InboxAsideFilterTabItem[];
};

export const INBOX_ASIDE_FILTER_GROUPS = [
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
] as const satisfies readonly InboxAsideFilterGroup[];
