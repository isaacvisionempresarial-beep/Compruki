"use client";

import { startTransition, type Dispatch, type RefObject, type SetStateAction } from "react";
import { followupStageLabel, forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import {
  fillInboxQuickReply,
  orderStatusQuickReply,
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  inboxBtn as btn,
  inboxBtnDark as btnDark,
  inboxCtrl as ctrl,
  type InboxFilterId,
} from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxComposer({
  active,
  withinCustomerWindow,
  customerWindow,
  businessPhoneLabel,
  sendAction,
  sending,
  sendState,
  draft,
  setDraft,
  composerKey,
  composerRef,
  maybeSignalTyping,
  draftAction,
  drafting,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
  shownOrders,
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templatePositions,
  templateVarValues,
  setTemplateVarValues,
  templateValuesJoined,
  activeFollowup,
  following,
  createCrmHoy,
  createCrmTomorrow,
  resolvingFollow,
  resolveFollowAction,
  advanceActiveCrmStage,
  snoozeActiveCrm,
  markActiveCrmHigh,
  movingCrmStage,
  savingCrmMeta,
  navIsCrm,
  filter,
  nextReply,
  openNextReply,
}: {
  active: InboxConversation;
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  businessPhoneLabel: string;
  sendAction: ActionFn;
  sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  draftAction: ActionFn;
  drafting: boolean;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
  shownOrders: PhoneOrderChip[];
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  activeFollowup: PhoneFollowupChip | null;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  resolvingFollow: boolean;
  resolveFollowAction: ActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
  navIsCrm: boolean;
  filter: InboxFilterId;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
}) {
  return (
<footer className="shrink-0 border-t border-line bg-card px-2.5 py-2">
  {!withinCustomerWindow ? (
    <p className="mb-1.5 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
      Fuera de ventana 24 h (o aún no te escribió). El texto libre no llega: abre{" "}
      <span className="font-semibold">Plantilla Meta</span> abajo
      {businessPhoneLabel
        ? ` o pídele un hola al ${businessPhoneLabel}.`
        : " o pídele un hola a tu WhatsApp Business."}
    </p>
  ) : (
    <p
      className={cx(
        "mb-1.5 rounded-[8px] px-2 py-1.5 text-[11px] leading-4",
        customerWindow.urgent
          ? "bg-warning-tint text-warning"
          : "bg-success-tint text-success",
      )}
    >
      Ventana abierta · quedan{" "}
      <span className="font-semibold tabular-nums">{customerWindow.leftLabel}</span>
      {customerWindow.urgent
        ? " — responde pronto o usa plantilla."
        : ": texto libre o respuestas rápidas."}
    </p>
  )}
  <form action={sendAction} className="flex flex-col gap-1.5">
    <input type="hidden" name="conversationId" value={active.id} />
    {withinCustomerWindow ? (
      <div className="flex min-w-0 flex-wrap items-center gap-1">
        <button
          type="button"
          disabled={drafting}
          className={btn}
          title="AG-07: arma un borrador (IA o plantilla). No envía solo."
          onClick={() => {
            maybeSignalTyping();
            const fd = new FormData();
            fd.set("conversationId", active.id);
            startTransition(() => {
              draftAction(fd);
            });
          }}
        >
          {drafting ? "…" : "Borrador AG-07"}
        </button>
        {shownOrders[0] ? (
          <button
            type="button"
            className={btn}
            title={orderStatusQuickReply(shownOrders[0], active.contactName || "")}
            onClick={() => {
              setDraft(orderStatusQuickReply(shownOrders[0]!, active.contactName || ""));
              maybeSignalTyping();
            }}
          >
            Estado pedido
          </button>
        ) : null}
        <select
          value={quickCategory}
          aria-label="Categoría de respuesta rápida"
          title="Filtrar respuestas por categoría"
          className={cx(ctrl, "w-[7.5rem]")}
          onChange={(event) => {
            setQuickCategory(event.target.value as QuickReplyCategory | "");
            setQuickReplyId("");
          }}
        >
          <option value="">Categoría…</option>
          {QUICK_REPLY_CATEGORIES.filter((cat) =>
            quickReplies.some((item) => item.category === cat.id),
          ).map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
        <select
          value={quickReplyId}
          aria-label="Respuesta rápida"
          title="Elige una respuesta para pegarla en el mensaje"
          disabled={!quickCategory}
          className={cx(ctrl, "min-w-0 flex-1 basis-[10rem]")}
          onChange={(event) => {
            const id = event.target.value;
            setQuickReplyId(id);
            const item = quickReplies.find((row) => row.id === id);
            if (!item) return;
            setDraft(fillInboxQuickReply(item.text, active.contactName || ""));
            maybeSignalTyping();
          }}
        >
          <option value="">
            {quickCategory ? "Respuesta…" : "Elige categoría"}
          </option>
          {quickReplies
            .filter((item) => !quickCategory || item.category === quickCategory)
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
        </select>
      </div>
    ) : null}
    <div className="flex items-stretch gap-1.5">
      <textarea
        key={`body-${active.id}-${composerKey}`}
        ref={composerRef}
        name="body"
        rows={4}
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          maybeSignalTyping();
        }}
        onFocus={() => maybeSignalTyping()}
        placeholder={
          withinCustomerWindow
            ? "Escribe el mensaje… (Enter envía, Shift+Enter salto de línea)"
            : "Texto libre bloqueado — usa plantilla Meta"
        }
        disabled={!withinCustomerWindow}
        onKeyDown={(event) => {
          if (!withinCustomerWindow) return;
          if (event.key !== "Enter" || event.shiftKey) return;
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }}
        className="min-h-[5.5rem] max-h-48 flex-1 resize-y rounded-[8px] border border-line bg-canvas px-2.5 py-2 text-sm leading-snug outline-none focus:border-ink disabled:opacity-60"
      />
      <button
        type="submit"
        name="mode"
        value="text"
        disabled={sending || !withinCustomerWindow || !draft.trim()}
        className={cx(btnDark, "self-end")}
      >
        {sending ? "…" : "Enviar"}
      </button>
    </div>
    {sendState.error ? (
      <p className="text-[11px] leading-4 text-danger">{sendState.error}</p>
    ) : null}
    {sendState.ok ? (
      <div className="flex flex-wrap items-center gap-1.5">
        <p className="text-[11px] leading-4 text-success">{sendState.ok}</p>
        {!activeFollowup ? (
          <>
            <button
              type="button"
              className={btn}
              title="Crear seguimiento CRM para hoy y asignártelo (tecla T)"
              disabled={following}
              onClick={createCrmHoy}
            >
              {following ? "…" : "CRM hoy"}
            </button>
            <button
              type="button"
              className={btn}
              title="Crear seguimiento CRM para mañana y asignártelo (tecla N)"
              disabled={following}
              onClick={createCrmTomorrow}
            >
              {following ? "…" : "CRM mañana"}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className={btnDark}
              title="Marcar seguimiento hecho (tecla H)"
              disabled={resolvingFollow}
              onClick={() => {
                if (!active?.id || !activeFollowup || resolvingFollow) return;
                const fd = new FormData();
                fd.set("conversationId", active.id);
                fd.set("followupId", activeFollowup.id);
                fd.set("status", "done");
                startTransition(() => {
                  resolveFollowAction(fd);
                });
              }}
            >
              {resolvingFollow ? "…" : "Hecho"}
            </button>
            {(() => {
              const nextStage = forwardFollowupStage(activeFollowup.stage);
              if (!nextStage) return null;
              return (
                <button
                  type="button"
                  className={btn}
                  title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
                  disabled={movingCrmStage}
                  onClick={() => advanceActiveCrmStage(nextStage)}
                >
                  {movingCrmStage ? "…" : `→ ${followupStageLabel(nextStage)}`}
                </button>
              );
            })()}
            <button
              type="button"
              className={btn}
              title="Posponer a mañana (tecla M)"
              disabled={savingCrmMeta}
              onClick={() => snoozeActiveCrm("tomorrow")}
            >
              {savingCrmMeta ? "…" : "Mañana"}
            </button>
            <button
              type="button"
              className={btn}
              title="Posponer 2 días"
              disabled={savingCrmMeta}
              onClick={() => snoozeActiveCrm("plus2")}
            >
              {savingCrmMeta ? "…" : "+2d"}
            </button>
            <button
              type="button"
              className={btn}
              title="Posponer 7 días"
              disabled={savingCrmMeta}
              onClick={() => snoozeActiveCrm("plus7")}
            >
              {savingCrmMeta ? "…" : "+7d"}
            </button>
            <button
              type="button"
              className={btn}
              title="Marcar prioridad alta (tecla P)"
              disabled={savingCrmMeta || activeFollowup.high}
              onClick={markActiveCrmHigh}
            >
              {savingCrmMeta ? "…" : "Alta"}
            </button>
            {activeFollowup.dueAt ? (
              <button
                type="button"
                className={btn}
                title="Quitar fecha de vencimiento (tecla C)"
                disabled={savingCrmMeta}
                onClick={() => snoozeActiveCrm("clear")}
              >
                {savingCrmMeta ? "…" : "Sin fecha"}
              </button>
            ) : null}
          </>
        )}
        {nextReply && nextReply.id !== active.id ? (
          <button
            type="button"
            className={btnDark}
            title={
              filter === "overdue"
                ? "Siguiente CRM vencido (tecla ])"
                : filter === "crmtoday"
                  ? "Siguiente CRM de hoy (tecla ])"
                  : filter === "crmhigh"
                    ? "Siguiente CRM alta (tecla ])"
                    : filter === "crmmine"
                      ? "Siguiente CRM mío (tecla ])"
                      : navIsCrm
                        ? "Siguiente seguimiento CRM (tecla ])"
                        : "Abrir el siguiente de la cola (tecla ])"
            }
            onClick={openNextReply}
          >
            {filter === "overdue"
              ? "Sig. Venc."
              : filter === "crmtoday"
                ? "Sig. Hoy"
                : filter === "crmhigh"
                  ? "Sig. Alta"
                  : filter === "crmmine"
                    ? "Sig. Míos"
                    : navIsCrm
                      ? "Sig. CRM"
                      : "Sig. en cola"}
          </button>
        ) : null}
      </div>
    ) : null}
    <details className="text-xs text-muted" open={!withinCustomerWindow}>
      <summary className="cursor-pointer font-semibold hover:text-ink">
        Plantilla Meta{templates.length ? ` (${templates.length})` : ""}
        {!withinCustomerWindow ? " · requerida" : ""}
      </summary>
      <div className="mt-1.5 flex flex-col gap-1.5">
        <div className="flex flex-wrap gap-1">
          {templates.length > 0 ? (
            <>
              <select
                aria-label="Plantilla aprobada"
                value={templateKey}
                onChange={(event) => setTemplateKey(event.target.value)}
                className={cx(ctrl, "min-w-[12rem] flex-1")}
              >
                {templates.map((item) => (
                  <option
                    key={`${item.name}-${item.language}`}
                    value={`${item.name}::${item.language}`}
                  >
                    {item.name} · {item.language}
                    {item.category ? ` · ${item.category}` : ""}
                  </option>
                ))}
              </select>
              <input type="hidden" name="templateName" value={selectedTemplate?.name || ""} />
              <input
                type="hidden"
                name="language"
                value={selectedTemplate?.language || "es"}
              />
            </>
          ) : (
            <>
              <input name="templateName" placeholder="Nombre" className={cx(ctrl, "w-[8rem]")} />
              <input name="language" defaultValue="es" className={cx(ctrl, "w-[4.5rem]")} />
            </>
          )}
          <input type="hidden" name="templateValues" value={templateValuesJoined} />
          <button type="submit" name="mode" value="template" disabled={sending} className={btn}>
            Enviar plantilla
          </button>
        </div>
        {selectedTemplate?.body ? (
          <p className="text-[11px] leading-4 text-muted">{selectedTemplate.body}</p>
        ) : null}
        {templatePositions.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {templatePositions.map((position) => (
              <label key={position} className="grid gap-0.5">
                <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
                  {`{{${position}}}`}
                </span>
                <input
                  value={templateVarValues[String(position)] || ""}
                  onChange={(event) =>
                    setTemplateVarValues((prev) => ({
                      ...prev,
                      [String(position)]: event.target.value,
                    }))
                  }
                  placeholder={position === 1 ? "Nombre" : `Valor ${position}`}
                  className={cx(ctrl, "w-[8.5rem]")}
                  required
                />
              </label>
            ))}
          </div>
        ) : null}
      </div>
      <p className="mt-1 text-[11px] text-muted">
        {templates.length === 0
          ? "Sin plantillas aprobadas. Créalas en Conexión → Plantillas."
          : "Las plantillas en español aparecen primero. Si Meta aún revisa saludo_compruki, usa hello_world."}
      </p>
    </details>
  </form>
</footer>
  );
}
