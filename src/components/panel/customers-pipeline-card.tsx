import Link from "next/link";
import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
} from "@/lib/crm-pipeline";
import { orderFocusHref } from "@/lib/store-order";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
  crmCtrl as ctrl,
  dueLabel,
  priorityDot,
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import {
  moveFollowupStageAction,
  resolveFollowupAction,
  updateFollowupMetaAction,
} from "@/server/followup-actions";

export function PipelineCard({
  task,
  pipelineReady,
  crmProReady,
  assignees,
  assigneeLabel,
  canOpenInbox,
  boardFilter,
}: {
  task: FollowupTask;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
}) {
  const boardFilterField =
    boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null;
  const due = dueLabel(task.dueAt);
  return (
    <li className="rounded-[8px] border border-line bg-canvas px-1.5 py-1.5">
      <div className="flex items-start gap-1">
        <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${priorityDot(task.priority)}`} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold text-ink">
            {task.customerName || "Sin nombre"}
            {task.orderNumber ? (
              <span className="font-normal text-muted"> · {task.orderNumber}</span>
            ) : null}
          </p>
          <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-muted">{task.note || "—"}</p>
          <p className="mt-0.5 text-[9px] text-muted">
            {assigneeLabel}
            {due ? (
              <span className={due.overdue ? " text-danger font-semibold" : ""}>
                {" · "}
                {due.day}
              </span>
            ) : null}
          </p>
        </div>
      </div>

      {pipelineReady ? (
        <div className="mt-1 flex items-center gap-1">
          <form action={moveFollowupStageAction} className="min-w-0 flex-1">
            {boardFilterField}
            <input type="hidden" name="id" value={task.id} />
            <select
              name="stage"
              defaultValue={task.stage}
              className={ctrl}
              aria-label="Etapa"
              title="Cambia etapa (sincroniza Inbox)"
              onChange={(event) => event.currentTarget.form?.requestSubmit()}
            >
              {FOLLOWUP_OPEN_STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
          </form>
          {(() => {
            const nextStage = forwardFollowupStage(task.stage);
            if (!nextStage) return null;
            return (
              <form action={moveFollowupStageAction} className="shrink-0">
                {boardFilterField}
                <input type="hidden" name="id" value={task.id} />
                <input type="hidden" name="stage" value={nextStage} />
                <button
                  type="submit"
                  className={btn}
                  title={`Avanzar a ${followupStageLabel(nextStage)}`}
                >
                  → {followupStageLabel(nextStage)}
                </button>
              </form>
            );
          })()}
        </div>
      ) : null}

      {crmProReady ? (
        <form action={updateFollowupMetaAction} className="mt-1 space-y-1">
          {boardFilterField}
          <input type="hidden" name="id" value={task.id} />
          <select
            name="assignedTo"
            defaultValue={task.assignedTo}
            className={ctrl}
            onChange={(event) => event.currentTarget.form?.requestSubmit()}
          >
            <option value="">Sin asignar</option>
            {assignees.map((person) => (
              <option key={person.userId} value={person.userId}>
                {person.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-1">
            <select
              name="priority"
              defaultValue={task.priority}
              className={ctrl}
              title="Prioridad"
              onChange={(event) => event.currentTarget.form?.requestSubmit()}
            >
              <option value="low">Baja</option>
              <option value="normal">Normal</option>
              <option value="high">Alta</option>
            </select>
            <input
              type="date"
              name="dueAt"
              defaultValue={task.dueAt ? task.dueAt.slice(0, 10) : ""}
              className={ctrl}
              onChange={(event) => event.currentTarget.form?.requestSubmit()}
            />
          </div>
          <div className="flex flex-wrap gap-1">
            <button type="submit" name="duePreset" value="today" className={btn} title="Vence hoy">
              Hoy
            </button>
            <button type="submit" name="duePreset" value="tomorrow" className={btn} title="Vence mañana">
              Mañana
            </button>
            <button type="submit" name="duePreset" value="plus2" className={btn} title="Vence en 2 días">
              +2d
            </button>
            <button type="submit" name="duePreset" value="plus7" className={btn} title="Vence en 7 días">
              +7d
            </button>
            {task.dueAt ? (
              <button type="submit" name="duePreset" value="clear" className={btn} title="Quitar fecha">
                Sin fecha
              </button>
            ) : null}
          </div>
        </form>
      ) : null}

      <div className="mt-1 flex flex-wrap gap-1">
        {crmProReady && task.priority !== "high" ? (
          <form action={updateFollowupMetaAction}>
            {boardFilterField}
            <input type="hidden" name="id" value={task.id} />
            <input type="hidden" name="assignedTo" value={task.assignedTo} />
            <input type="hidden" name="dueAt" value={task.dueAt ? task.dueAt.slice(0, 10) : ""} />
            <input type="hidden" name="priority" value="high" />
            <button type="submit" className={btn} title="Marcar prioridad alta">
              Alta
            </button>
          </form>
        ) : null}
        <form action={resolveFollowupAction}>
          {boardFilterField}
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="status" value="done" />
          <button type="submit" className={btnPrimary}>
            Hecho
          </button>
        </form>
        <form action={resolveFollowupAction}>
          {boardFilterField}
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="status" value="dismissed" />
          <button type="submit" className={btn} aria-label="Descartar">
            ×
          </button>
        </form>
        {task.phone && canOpenInbox ? (
          <Link
            href={`/panel/inbox?phone=${encodeURIComponent(task.phone)}${
              task.customerName ? `&name=${encodeURIComponent(task.customerName)}` : ""
            }`}
            className={btn}
          >
            Inbox
          </Link>
        ) : null}
        {task.orderNumber ? (
          <Link href={orderFocusHref(task.orderNumber)} className={btn}>
            Pedido
          </Link>
        ) : null}
      </div>
    </li>
  );
}
