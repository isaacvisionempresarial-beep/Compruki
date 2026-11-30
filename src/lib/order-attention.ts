/** Colas "Por atender": un pedido, un siguiente paso. */
import type { OrderStatus } from "@/lib/demo-data";
import {
  adoptCatalogCosts,
  catalogCostMix,
  costQueueWarning,
  needsCatalogCost,
  orderCostCopyNote,
  type CostGuide,
  type CostLine,
} from "@/lib/order-costs";
import { costDrift, costDriftNote } from "@/lib/order-drift";
import {
  awaitsDropiNumber,
  dispatchQueueNote,
  needsLateDropiNumber,
  prepareQueueNote,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  readyToResolve,
} from "@/lib/order-dropi-gates";
import { needsClosedDepartment, needsDepartment } from "@/lib/order-edit-gates";
import {
  buyerNoteQueueNote,
  needsBuyerNoteReview,
  needsCustomerNotice,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
} from "@/lib/order-flags";
import {
  confirmQueueNote,
  missingSizeQueueNote,
  needsSize,
  readyToConfirm,
  type SizeGuide,
} from "@/lib/order-size";

export type AttentionOrder = {
  id: string;
  number: string;
  status: OrderStatus;
  collected: boolean;
  customerName: string;
  phone: string;
  city: string;
  createdAt: string;
  department?: string;
  providerRef?: string;
  customerReason?: string;
  returnFreight?: number;
  buyerNote?: string;
  buyerNoteSeenAt?: string;
  customerNotifiedAt?: string;
  campaignEntry?: boolean;
  history?: Array<{ summary: string }>;
  lines: CostLine[];
  total: number;
  actualShipping?: number;
  collectionCost?: number;
  idempotencyKey?: string;
  viewToken?: string;
  document?: string;
  address?: string;
  reference?: string;
  payment?: "contra_entrega";
  internalNote?: string;
};

export type AttentionRow<T extends AttentionOrder = AttentionOrder> = {
  order: T;
  note: string;
  also: string[];
  cta: string;
};

const OWNER_MONEY_QUEUE = new Set(["cola-cobro", "cola-flete-devolucion", "cola-costo", "cola-costo-hoy"]);

export function attentionQueueIsOwnerMoney(id: string) {
  return OWNER_MONEY_QUEUE.has(id);
}

export function attentionQueues<T extends AttentionOrder>(
  orders: T[],
  guides: SizeGuide[] = [],
  canManageOrderMoney = true,
  costGuides: CostGuide[] = [],
) {
  const defs: Array<{
    id: string;
    title: string;
    hint: string;
    short: string;
    cta: string;
    match: (order: T) => boolean;
    note: (order: T) => string;
  }> = [
    {
      id: "cola-aviso-comprador",
      title: "Aviso del comprador",
      hint: "El cliente dejó un texto en el pedido. Léelo y márcalo. No envía mensaje ni cambia el estado. El total guardado no cambia.",
      short: "aviso comprador",
      cta: "Marqué leído",
      match: needsBuyerNoteReview,
      note: (order) => buyerNoteQueueNote(order),
    },
    {
      id: "cola-confirmar",
      title: "Se pueden confirmar",
      hint: "Pendientes listos para confirmar. Puede faltar departamento o costo; no bloquean la confirmación. El total guardado no cambia.",
      short: "confirmar",
      cta: "Confirmar",
      match: (order) => readyToConfirm(order, guides),
      note: (order) => confirmQueueNote(order, guides) || "Listo para confirmar.",
    },
    {
      id: "cola-talla",
      title: "Falta la talla o el tamaño",
      hint: "Pendientes que no se confirman hasta anotar la talla o el tamaño. El total guardado no cambia.",
      short: "talla",
      cta: "Anotar talla",
      match: (order) => needsSize(order, guides),
      note: (order) => missingSizeQueueNote(order, guides),
    },
    {
      id: "cola-departamento",
      title: "Falta el departamento",
      hint: "Pedidos que todavía se pueden corregir y no tienen departamento. El total guardado no cambia.",
      short: "departamento",
      cta: "Anotar departamento",
      match: needsDepartment,
      note: () => "Falta el departamento. El total guardado no cambia.",
    },
    {
      id: "cola-departamento-cerrado",
      title: "Falta el departamento y la entrega ya no se corrige",
      hint: "Están en transporte, entregados o devueltos. Anotar el departamento no cambia el estado ni el cobro. El total guardado no cambia.",
      short: "departamento cerrado",
      cta: "Anotar departamento",
      match: needsClosedDepartment,
      note: () => "Falta el departamento. La entrega ya no se corrige. El total guardado no cambia.",
    },
    {
      id: "cola-preparacion",
      title: "Listos para preparación",
      hint: "Confirmados con número de Dropi anotado. Abre el paquete AG-06 o pásalos a preparación a mano. No los envía. El total guardado no cambia.",
      short: "preparación",
      cta: "Preparar paquete",
      match: readyToPrepare,
      note: (order) => prepareQueueNote(order),
    },
    {
      id: "cola-despacho",
      title: "Por anotar despacho",
      hint: "Pedidos en preparación. El despacho se anota a mano. El total guardado no cambia.",
      short: "despacho",
      cta: "Anotar despacho",
      match: readyToDispatch,
      note: (order) => dispatchQueueNote(order),
    },
    {
      id: "cola-entrega",
      title: "Por marcar entregado",
      hint: "Están en transporte. Marcarlos no cobra y el recaudo sigue pendiente. El total guardado no cambia.",
      short: "entregado",
      cta: "Marcar entregado",
      match: readyToDeliver,
      note: () => "Está en transporte. Marcarlo como entregado no cobra. El recaudo sigue pendiente. El total guardado no cambia.",
    },
    {
      id: "cola-numero-dropi",
      title: "Falta el número de Dropi",
      hint: "En un confirmado, sin número no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: awaitsDropiNumber,
      note: (order) =>
        order.status === "confirmado"
          ? "Sin el número de Dropi no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia."
          : "Falta el número de Dropi. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
    },
    {
      id: "cola-motivo",
      title: "Falta el motivo de la incidencia",
      hint: "Sin motivo no se resuelve. El cliente ve que se detuvo, sin la causa. El total guardado no cambia.",
      short: "motivo incidencia",
      cta: "Anotar motivo",
      match: needsIncidenceReason,
      note: () => "Falta el motivo. El cliente no ve la causa. Sin él no se resuelve. El total guardado no cambia.",
    },
    {
      id: "cola-resolver",
      title: "Lista para resolver la incidencia",
      hint: "Ya tiene motivo. Resolverla la deja confirmada. No la envía a Dropi. El total guardado no cambia.",
      short: "resolver",
      cta: "Resolver",
      match: readyToResolve,
      note: () => "Ya tiene motivo. Resolverla la deja confirmada. No la envía a Dropi. El total guardado no cambia.",
    },
    {
      id: "cola-devolucion",
      title: "Falta el motivo de la devolución",
      hint: "El cliente ve la devolución sin la causa. Anotarla no cambia el estado. El total guardado no cambia.",
      short: "motivo devolución",
      cta: "Anotar motivo",
      match: needsReturnReason,
      note: () => "Falta el motivo. El cliente no ve la causa. El total guardado no cambia.",
    },
    {
      id: "cola-cobro",
      title: "Falta anotar el recaudo",
      hint: canManageOrderMoney
        ? "Entregados sin la marca de cobro. Marcarla no es un cobro de este sitio. El total guardado no cambia."
        : "Entregados sin la marca de cobro. La marca la guarda el propietario. El total guardado no cambia.",
      short: "recaudo",
      cta: canManageOrderMoney ? "Marcar cobrado" : "Ver pedido",
      match: readyToCollect,
      note: () =>
        canManageOrderMoney
          ? "Está entregado y el recaudo no está anotado. Marcarlo no es un cobro de este sitio. El total guardado no cambia."
          : "Está entregado y el recaudo no está anotado. Lo marca el propietario. El total guardado no cambia.",
    },
    {
      id: "cola-flete-devolucion",
      title: "Falta anotar el flete de la devolución",
      hint: canManageOrderMoney
        ? "Vacío no resta. Si no hubo flete, anota 0; si lo hubo, anótalo. El total guardado no cambia."
        : "Vacío no resta. Lo anota el propietario. El total guardado no cambia.",
      short: "flete devolución",
      cta: canManageOrderMoney ? "Anotar flete" : "Ver pedido",
      match: needsReturnFreight,
      note: () =>
        canManageOrderMoney
          ? "El flete no está anotado. Vacío no resta. El total guardado no cambia."
          : "El flete no está anotado. Lo anota el propietario. El total guardado no cambia.",
    },
    {
      id: "cola-costo",
      title: "Sin costo en el pedido",
      hint: canManageOrderMoney
        ? "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia la reemplaza. Si ya está cobrado, falta para la utilidad realizada. Copiarlas no cambia el total guardado."
        : "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia del propietario la reemplaza. El total guardado no cambia.",
      short: "costo",
      cta: canManageOrderMoney ? "Copiar costo" : "Ver pedido",
      match: needsCatalogCost,
      note: (order) => {
        const warning = canManageOrderMoney
          ? costQueueWarning(order)
          : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.";
        const fill = orderCostCopyNote(order, costGuides);
        return fill ? `${warning} ${fill}` : warning;
      },
    },
    {
      id: "cola-costo-hoy",
      title: "La ficha de hoy tiene otro costo",
      hint: canManageOrderMoney
        ? "El pedido conserva el costo guardado. El botón del pedido copia las cifras de hoy. No cambia el precio ni el total guardado."
        : "El pedido conserva el costo guardado. Lo copia el propietario. No cambia el precio ni el total guardado.",
      short: "costo de hoy",
      cta: canManageOrderMoney ? "Usar las cifras de hoy" : "Ver pedido",
      match: (order) => costDrift(order, costGuides).length > 0,
      note: (order) => {
        const detail = [costDriftNote(costDrift(order, costGuides)), orderCostCopyNote(order, costGuides)].filter(Boolean).join(" ");
        return canManageOrderMoney
          ? `${detail} El botón del pedido copia esas cifras. Esta lista no las guarda.`
          : `${detail} Lo copia el propietario.`;
      },
    },
    {
      id: "cola-aviso",
      title: "Falta avisarle al cliente",
      hint: "El estado ya cambió y todavía no marcaste que le avisaste. Esa marca no envía el mensaje. El total guardado no cambia.",
      short: "aviso al cliente",
      cta: "Marcar aviso",
      match: needsCustomerNotice,
      note: () => "Falta avisarle. El mensaje está en la ficha. El total guardado no cambia.",
    },
    {
      id: "cola-numero-cerrado",
      title: "Falta el número en un pedido ya cerrado",
      hint: "Incidencia, entregado o devuelto. Anotarlo no resuelve, no crea otro pedido y no lo envía. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: needsLateDropiNumber,
      note: () => "Falta el número de Dropi. Anotarlo no crea otro pedido ni lo envía. El total guardado no cambia.",
    },
  ];

  const claimed = new Set<string>();
  const ordered = canManageOrderMoney
    ? defs
    : [
        ...defs.filter((def) => !attentionQueueIsOwnerMoney(def.id)),
        ...defs.filter((def) => attentionQueueIsOwnerMoney(def.id)),
      ];
  return ordered
    .map((def) => {
      const rows: AttentionRow<T>[] = [];
      for (const order of orders) {
        if (!def.match(order) || claimed.has(order.id)) continue;
        claimed.add(order.id);
        const also = defs.filter((other) => other.id !== def.id && other.match(order)).map((other) => {
          if (other.id !== "cola-costo" || !canManageOrderMoney) return other.short;
          const adopted = adoptCatalogCosts(order, costGuides);
          return !adopted.error && catalogCostMix(order.lines, adopted.lines).replaced ? "costo y cifras" : other.short;
        });
        let cta = def.cta;
        if (def.id === "cola-costo" && canManageOrderMoney) {
          const adopted = adoptCatalogCosts(order, costGuides);
          if (!adopted.error && catalogCostMix(order.lines, adopted.lines).replaced) cta = "Copiar costo y cifras";
        }
        rows.push({ order, note: def.note(order), also, cta });
      }
      return { id: def.id, title: def.title, hint: def.hint, rows };
    })
    .filter((queue) => queue.rows.length > 0);
}

export function attentionCostAside<T extends AttentionOrder>(
  note: string,
  order: T,
  guides: CostGuide[],
  canManageOrderMoney = true,
) {
  const copy = orderCostCopyNote(order, guides);
  if (!copy || note.includes(copy)) return "";
  const who = canManageOrderMoney
    ? "El botón del pedido lo copia. Esta lista no lo guarda."
    : "Lo copia el propietario. Esta lista no lo guarda.";
  return `Ese costo no es el siguiente paso. ${copy} ${who}`;
}
