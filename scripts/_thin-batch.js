const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "src", "components", "panel");

function write(rel, contents) {
  const p = path.join(root, rel);
  fs.writeFileSync(p, contents);
  console.log("wrote", rel, fs.readFileSync(p, "utf8").split(/\r?\n/).length);
}

write(
  "profitability-results-panel-intro.tsx",
  `"use client";

import Link from "next/link";

export function ProfitabilityResultsPanelIntro({
  canManageOrderMoney,
  periodShift,
}: {
  canManageOrderMoney: boolean;
  periodShift?: string;
}) {
  return (
    <>
      <p className="mt-4 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
      <h3 className="mt-0.5 text-sm font-semibold">La cuenta por producto</h3>
      <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
        Estimado es el margen de confirmados. Utilidad es lo entregado y marcado como cobrado. Ninguna es dinero cobrado en el sitio ni el total guardado del pedido. Si la ficha de hoy es otra, el producto muestra las dos cifras y las cuentas siguen con lo guardado. Los pedidos van bajo «Ver pedidos».{" "}
        {canManageOrderMoney
          ? "El precio de la ficha se cambia en Catálogo."
          : "El precio de la ficha lo cambia el propietario en Catálogo."}
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href="/panel/catalogo"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir catálogo
        </Link>
      </nav>
      {periodShift ? <p className="mt-3 text-sm leading-5">{periodShift}</p> : null}
    </>
  );
}
`,
);

write(
  "customers-screen-assignee.ts",
  `import type { CrmAssignee } from "@/components/panel/customers-screen-shared";

export function customersAssigneeLabel(assignees: CrmAssignee[], userId: string) {
  return userId ? assignees.find((item) => item.userId === userId)?.name || "Asignado" : "Libre";
}
`,
);

write(
  "customers-screen.tsx",
  `"use client";

import { CustomersScreenBody } from "@/components/panel/customers-screen-body";
import { CustomersScreenHeader } from "@/components/panel/customers-screen-header";
import type { CustomersScreenProps } from "@/components/panel/customers-screen-props";
import { useCustomersScreenState } from "@/components/panel/customers-screen-state";
import { customersAssigneeLabel } from "@/components/panel/customers-screen-assignee";

export type { CrmAssignee } from "@/components/panel/customers-screen-shared";

export function CustomersScreen({
  accounts = [],
  contacts,
  openTasks,
  assignees = [],
  actorUserId = "",
  initialBoardFilter = "all",
  tableReady,
  pipelineReady = true,
  crmProReady = false,
  priority = null,
  ag07Enabled = true,
  flash = null,
  error = null,
  policyError = null,
  canOpenInbox = true,
  boardBadges = null,
}: CustomersScreenProps) {
  const { boardFilter, setBoardFilter, filteredTasks, visibleContacts, byStage, filterCounts } =
    useCustomersScreenState({
      openTasks,
      contacts,
      actorUserId,
      initialBoardFilter,
      boardBadges,
    });

  return (
    <div className="mx-auto max-w-[1600px] pb-6">
      <CustomersScreenHeader
        filterCounts={filterCounts}
        boardFilter={boardFilter}
        setBoardFilter={setBoardFilter}
        canOpenInbox={canOpenInbox}
        tableReady={tableReady}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        flash={flash}
        error={error}
        policyError={policyError}
      />
      <CustomersScreenBody
        accounts={accounts}
        openTasks={openTasks}
        filteredTasks={filteredTasks}
        visibleContacts={visibleContacts}
        contacts={contacts}
        byStage={byStage}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        assignees={assignees}
        assigneeLabel={(userId) => customersAssigneeLabel(assignees, userId)}
        canOpenInbox={canOpenInbox}
        boardFilter={boardFilter}
        tableReady={tableReady}
        priority={priority}
        ag07Enabled={ag07Enabled}
      />
    </div>
  );
}
`,
);

write(
  "whatsapp-screen-panels.tsx",
  `"use client";

import { WhatsAppConnectionPanel } from "@/components/panel/whatsapp-connection-panel";
import { WhatsAppRecentMessagesPanel } from "@/components/panel/whatsapp-recent-messages-panel";
import { WhatsAppSendTestPanel } from "@/components/panel/whatsapp-send-test-panel";
import { WhatsAppSetupPanel } from "@/components/panel/whatsapp-setup-panel";
import { WhatsAppTemplatesPanel } from "@/components/panel/whatsapp-templates-panel";
import { WhatsAppWebhookPanel } from "@/components/panel/whatsapp-webhook-panel";
import type { useWhatsAppScreenActions } from "@/components/panel/use-whatsapp-screen-actions";

type Wa = ReturnType<typeof useWhatsAppScreenActions>;

export function WhatsAppScreenPanels({ wa, webhookUrl }: { wa: Wa; webhookUrl: string }) {
  return (
    <>
      <WhatsAppConnectionPanel
        connection={wa.connection}
        verifyAction={wa.verifyAction}
        verifying={wa.verifying}
      />
      <WhatsAppTemplatesPanel
        connection={wa.connection}
        templates={wa.templates}
        tplAction={wa.tplAction}
        tplBusy={wa.tplBusy}
        tplState={wa.tplState}
        listAction={wa.listAction}
        listing={wa.listing}
        listState={wa.listState}
      />
      <WhatsAppWebhookPanel webhookUrl={webhookUrl} />
      <WhatsAppSendTestPanel
        connection={wa.connection}
        templates={wa.templates}
        sendAction={wa.sendAction}
        sending={wa.sending}
        feedbackError={wa.feedbackError}
        feedbackOk={wa.feedbackOk}
      />
      <WhatsAppRecentMessagesPanel recent={wa.recent} />
      <WhatsAppSetupPanel />
    </>
  );
}
`,
);

write(
  "whatsapp-screen.tsx",
  `"use client";

import Link from "next/link";
import { useWhatsAppScreenActions } from "@/components/panel/use-whatsapp-screen-actions";
import { WhatsAppScreenPanels } from "@/components/panel/whatsapp-screen-panels";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function WhatsAppScreen({
  connection: initialConnection,
  recent: initialRecent,
  templates: initialTemplates = [],
  webhookUrl,
  roleLabel,
}: {
  connection: WhatsAppConnectionState;
  recent: RecentWaMessage[];
  templates?: WhatsAppTemplateRow[];
  webhookUrl: string;
  roleLabel: string;
}) {
  const wa = useWhatsAppScreenActions(initialConnection, initialRecent, initialTemplates);

  return (
    <div className="mx-auto max-w-[1100px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">WhatsApp</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Meta Cloud API · conexión del número, webhook y prueba de envío. Conversaciones en{" "}
        <Link href="/panel/inbox" className="font-semibold text-ink underline-offset-2 hover:underline">
          Inbox
        </Link>
        . Acceso: {roleLabel}.
      </p>
      <WhatsAppScreenPanels wa={wa} webhookUrl={webhookUrl} />
    </div>
  );
}
`,
);

write(
  "use-inbox-screen-navigation-queues-result.ts",
  `import type { useInboxQueues } from "@/components/panel/use-inbox-queues";
import type { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

type Queues = ReturnType<typeof useInboxQueues>;
type AssigneeName = ReturnType<typeof useInboxAssigneeName>;

export function inboxScreenNavigationQueuesResult(
  router: AppRouterInstance,
  nowTick: number,
  queues: Queues,
  assigneeName: AssigneeName,
) {
  return {
    router,
    nowTick,
    unreadTotal: queues.unreadTotal,
    filterCounts: queues.filterCounts,
    crmQueue: queues.crmQueue,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    navQueue: queues.navQueue,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    replyQueueForUi: queues.replyQueueForUi,
    visible: queues.visible,
    assigneeName,
  };
}
`,
);

write(
  "use-inbox-screen-navigation-queues.ts",
  `"use client";

import { useRouter } from "next/navigation";
import { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import { useInboxQueues } from "@/components/panel/use-inbox-queues";
import { useInboxNowTick, useInboxPollRefresh } from "@/components/panel/use-inbox-refresh";
import { useInboxUrlSync } from "@/components/panel/use-inbox-url-sync";
import { inboxScreenNavigationQueuesResult } from "@/components/panel/use-inbox-screen-navigation-queues-result";
import { type UseInboxScreenNavigationQueuesInput } from "@/components/panel/use-inbox-screen-navigation-queues-types";

export type { UseInboxScreenNavigationQueuesInput } from "@/components/panel/use-inbox-screen-navigation-queues-types";

export function useInboxScreenNavigationQueues({
  conversations,
  activeId,
  actorUserId,
  crmById,
  filterBadges = null,
  filter,
  stageFilter,
  query,
  panelQuery,
  assignees,
  sendState,
}: UseInboxScreenNavigationQueuesInput) {
  const router = useRouter();
  const nowTick = useInboxNowTick();
  const queues = useInboxQueues({
    conversations,
    actorUserId,
    crmById,
    filterBadges,
    filter,
    stageFilter,
    query,
    panelQuery,
    nowTick,
    activeId,
  });
  useInboxPollRefresh({ router, sendState, busyQueue: queues.busyQueue });
  useInboxUrlSync(activeId, filter);
  const assigneeName = useInboxAssigneeName(assignees);
  return inboxScreenNavigationQueuesResult(router, nowTick, queues, assigneeName);
}
`,
);

write(
  "panel-shell-nav-groups-tienda.ts",
  `import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function panelNavTiendaGroup(crmOverdue: number): PanelNavGroup {
  return {
    id: "tienda",
    label: "Tienda",
    items: [
      { id: "panel", label: "Panel principal", icon: "panel", href: "/panel" },
      { id: "pedidos", label: "Pedidos", icon: "orders", href: "/panel/pedidos" },
      {
        id: "clientes",
        label: "Clientes",
        icon: "people",
        href: crmOverdue > 0 ? "/panel/clientes?f=overdue" : "/panel/clientes",
        badge: crmOverdue > 0 ? crmOverdue : undefined,
      },
      { id: "catalogo", label: "Catálogo", icon: "catalog", href: "/panel/catalogo" },
      { id: "rentabilidad", label: "Rentabilidad", icon: "chart", href: "/panel/rentabilidad" },
    ],
  };
}
`,
);

write(
  "panel-shell-nav-groups-ops.ts",
  `import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function panelNavOperacionGroup(inboxBadge: number, inboxHref: string): PanelNavGroup {
  return {
    id: "operacion",
    label: "Operación",
    items: [
      { id: "sincronizacion", label: "Sincronización", icon: "sync", href: "/panel/sincronizacion" },
      {
        id: "inbox",
        label: "Inbox",
        icon: "chat",
        href: inboxHref,
        badge: inboxBadge > 0 ? inboxBadge : undefined,
      },
      { id: "whatsapp", label: "WhatsApp", icon: "link", href: "/panel/whatsapp" },
      { id: "conexiones", label: "Conexiones", icon: "link", href: "/panel/conexiones" },
    ],
  };
}

export function panelNavSistemaGroup(): PanelNavGroup {
  return {
    id: "sistema",
    label: "Sistema",
    items: [
      { id: "agentes", label: "Centro de agentes", icon: "spark", href: "/panel/agentes" },
      { id: "usuarios", label: "Usuarios", icon: "people", href: "/panel/usuarios", requiresUsersManage: true },
      { id: "ajustes", label: "Configuración", icon: "settings", href: "/panel/ajustes" },
    ],
  };
}
`,
);

write(
  "panel-shell-nav-data.ts",
  `import type { IconName } from "@/components/icons";
import { panelNavTiendaGroup } from "@/components/panel/panel-shell-nav-groups-tienda";
import {
  panelNavOperacionGroup,
  panelNavSistemaGroup,
} from "@/components/panel/panel-shell-nav-groups-ops";

export type PanelNavItem = {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  requiresUsersManage?: boolean;
  badge?: number;
};

export type PanelNavGroup = {
  id: string;
  label: string;
  items: PanelNavItem[];
};

export function buildNavGroups(
  canManageUsers: boolean,
  inboxBadge: number,
  inboxHref: string,
  crmOverdue: number,
): PanelNavGroup[] {
  const groups: PanelNavGroup[] = [
    panelNavTiendaGroup(crmOverdue),
    panelNavOperacionGroup(inboxBadge, inboxHref),
    panelNavSistemaGroup(),
  ];
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.requiresUsersManage || canManageUsers),
    }))
    .filter((group) => group.items.length > 0);
}
`,
);

console.log("batch1 done");
