"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { formatDay } from "@/lib/format";
import {
  customerMessage,
  needsBuyerNoteReview,
  needsCustomerNotice,
  needsIncidenceReason,
  needsReturnReason,
  validateCustomerReason,
  whatsAppHref,
  type StoreOrder,
} from "@/lib/store-order";
import {
  markBuyerNoteSeenAction,
  markCustomerNoticeAction,
  saveIncidenceReasonAction,
  saveInternalNoteAction,
  saveReturnReasonAction,
} from "@/server/store-actions";
import { FormTools, freightInput, initialState, MotivoMessagePreview } from "@/components/panel/order-panel-shared";

export function ReturnReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveReturnReasonAction, initialState);
  const [reason, setReason] = useState(order.customerReason ?? "");
  const [syncedReason, setSyncedReason] = useState(order.customerReason);
  if (order.customerReason !== syncedReason) {
    setSyncedReason(order.customerReason);
    setReason(order.customerReason ?? "");
  }
  const next = validateCustomerReason(reason).value ?? "";
  const current = (order.customerReason ?? "").trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next !== current;

  if (order.status !== "devuelto") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devolución</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-devolucion-${order.id}`}>
        Motivo de la devolución
        <textarea
          id={`motivo-devolucion-${order.id}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. No cambia el estado ni
          sale en el texto para Dropi. El total guardado no cambia.
        </span>
      </label>
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {reasonState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={reasonPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            reasonPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {reasonPending ? "Guardando…" : "Guardar motivo"}
        </button>
      </FormTools>
    </form>
  );
}

export function IncidenceReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveIncidenceReasonAction, initialState);
  const [reason, setReason] = useState(order.customerReason ?? "");
  const [syncedReason, setSyncedReason] = useState(order.customerReason);
  if (order.customerReason !== syncedReason) {
    setSyncedReason(order.customerReason);
    setReason(order.customerReason ?? "");
  }
  const next = validateCustomerReason(reason).value ?? "";
  const current = (order.customerReason ?? "").trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next !== current;

  if (order.status !== "incidencia") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Incidencia</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-incidencia-${order.id}`}>
        Motivo de la incidencia
        <textarea
          id={`motivo-incidencia-${order.id}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. Sin este motivo no se
          resuelve. Anotarlo no la resuelve ni sale en el texto para Dropi. El total guardado no cambia.
        </span>
      </label>
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {reasonState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
         
          disabled={reasonPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            reasonPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {reasonPending ? "Guardando…" : "Guardar motivo"}
        </button>
      </FormTools>
    </form>
  );
}

export function InternalNoteForm({ order }: { order: StoreOrder }) {
  const [value, setValue] = useState(order.internalNote ?? "");
  const [syncedNote, setSyncedNote] = useState(order.internalNote);
  if (order.internalNote !== syncedNote) {
    setSyncedNote(order.internalNote);
    setValue(order.internalNote ?? "");
  }
  const [noteState, noteAction, notePending] = useActionState(saveInternalNoteAction, initialState);
  const nextNote = value.trim();
  const currentNote = (order.internalNote ?? "").trim();
  const canSave = nextNote.length <= 280 && nextNote !== currentNote;

  return (
    <form action={noteAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Interna</p>
      <label className="text-sm font-semibold" htmlFor={`nota-${order.id}`}>
        Nota interna
        <textarea
          id={`nota-${order.id}`}
         
          name="internalNote"
          rows={3}
          maxLength={280}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Solo la ves tú, hasta 280 caracteres. No sale en el mensaje al cliente ni en el texto para Dropi. Vacío: se
          quita. Sin un cambio el botón queda bloqueado. El total guardado no cambia.
        </span>
      </label>
      {canSave ? (
        <p className="text-sm leading-5 text-ink">
          {nextNote
            ? "Si guardas, solo tú ves esta nota. No sale en el mensaje al cliente ni en el texto para Dropi. El total guardado no cambia."
            : "Si guardas, se quita la nota. Dejas de verla aquí. El total guardado no cambia."}
          {nextNote ? <span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{nextNote}</span> : null}
        </p>
      ) : null}
      {noteState.orderId === order.id && noteState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {noteState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={notePending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            notePending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Guardar nota
        </button>
      </FormTools>
    </form>
  );
}

export function BuyerNoteReview({ order }: { order: StoreOrder }) {
  const [state, action, pending] = useActionState(markBuyerNoteSeenAction, initialState);
  const seen = Boolean(order.buyerNoteSeenAt);
  return (
    <div className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Comprador</p>
      <p className="text-sm leading-5">
        <span className="font-semibold">Aviso del cliente. </span>
        {order.buyerNote}
      </p>
      <form action={action} className="grid gap-2">
        <input type="hidden" name="orderId" value={order.id} />
        <input type="hidden" name="intent" value={seen ? "quitar" : "leer"} />
        {seen ? (
          <p className="text-sm leading-5 text-ink">
            Lo marcaste leído el {formatDay(order.buyerNoteSeenAt?.slice(0, 10) ?? "")}. Si quitas la marca, vuelve a Por
            atender. No envía mensaje. El total guardado no cambia.
          </p>
        ) : (
          <p className="text-sm leading-5 text-ink">
            Márcalo cuando lo hayas leído. Sale de Por atender. No envía mensaje ni cambia el estado. El total guardado
            no cambia.
          </p>
        )}
        {state.orderId === order.id && state.error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {state.error}
          </p>
        ) : null}
        <FormTools>
          <button
            type="submit"
            title="No envía mensaje ni cobra. El total guardado no cambia."
            disabled={pending}
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait"
          >
            {seen ? "Quitar lectura" : "Marqué leído"}
          </button>
        </FormTools>
      </form>
    </div>
  );
}

export function CustomerNote({ order }: { order: StoreOrder }) {
  const text = customerMessage(order);
  const href = whatsAppHref(order.phone, text);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  function copy() {
    const node = document.getElementById(`mensaje-${order.id}`);
    if (!(node instanceof HTMLTextAreaElement)) return;
    node.focus();
    node.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(text).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  return (
    <div className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cliente</p>
      <label className="text-sm font-semibold" htmlFor={`mensaje-${order.id}`}>
        Mensaje para el cliente
        <textarea
          id={`mensaje-${order.id}`}
          title="Leerlo no envía el mensaje ni cobra. El total guardado no cambia."
          readOnly
          rows={4}
          value={text}
          className="mt-1 min-h-24 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Sale del estado del pedido. Lo envías tú. Copiarlo o abrir WhatsApp no lo envía; el total guardado no cambia.
        </span>
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar mensaje de ${order.number}`}
         
          onClick={copy}
        >
          {copied === "ok" ? "Mensaje copiado" : "Copiar mensaje"}
        </button>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            title="Abrirlo no envía el mensaje. El total guardado no cambia."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir en WhatsApp
          </a>
        ) : null}
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-sm text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni cambia el total guardado.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          No se pudo copiar. El mensaje queda seleccionado para copiarlo a mano.
        </p>
      ) : null}
      <CustomerNotice order={order} />
    </div>
  );
}

function CustomerNotice({ order }: { order: StoreOrder }) {
  const [noticeState, noticeAction, noticePending] = useActionState(markCustomerNoticeAction, initialState);
  const marked = Boolean(order.customerNotifiedAt);
  return (
    <form action={noticeAction} className="grid gap-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="intent" value={marked ? "quitar" : "avisar"} />
      {marked ? (
        <p className="text-sm leading-5 text-ink">
          Avisaste al cliente el {formatDay(order.customerNotifiedAt?.slice(0, 10) ?? "")}. Desde aquí no se envió. Si
          quitas la marca, vuelve a la lista de los que faltan por avisar. No envía el mensaje ni abre WhatsApp. El
          total guardado no cambia.
        </p>
      ) : (
        <p className="text-sm leading-5 text-ink">
          Si marcas, queda anotado que avisaste. El estado del pedido no cambia. No envía el mensaje ni abre WhatsApp.
          El total guardado no cambia.
        </p>
      )}
      {noticeState.orderId === order.id && noticeState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {noticeState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          title="No envía el mensaje ni cobra. El total guardado no cambia."
          disabled={noticePending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait"
        >
          {marked ? "Quitar aviso" : "Ya avisé al cliente"}
        </button>
      </FormTools>
    </form>
  );
}
