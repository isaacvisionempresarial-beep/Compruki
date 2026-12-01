import type { CrmContact } from "@/lib/crm-contacts";
import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import {
  crmCtrl as ctrl,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";

export function CustomersContactsPanelCardFormFields({
  contact,
  assignees,
  tableReady,
  crmProReady,
}: {
  contact: CrmContact;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
}) {
  return (
    <>
      <input type="hidden" name="phone" value={contact.phone} />
      <input type="hidden" name="customerName" value={contact.customerName} />
      <input type="hidden" name="orderNumber" value={contact.latestOrderNumber} />
      <div className="grid grid-cols-2 gap-1.5">
        <select name="stage" defaultValue="nuevo" disabled={!tableReady} className={ctrl}>
          {FOLLOWUP_OPEN_STAGES.map((stage) => (
            <option key={stage.id} value={stage.id}>
              {stage.label}
            </option>
          ))}
        </select>
        <select
          name="priority"
          defaultValue="normal"
          disabled={!tableReady || !crmProReady}
          className={ctrl}
        >
          <option value="low">Baja</option>
          <option value="normal">Normal</option>
          <option value="high">Alta</option>
        </select>
      </div>
      {crmProReady ? (
        <div className="grid grid-cols-2 gap-1.5">
          <select name="assignedTo" defaultValue="" disabled={!tableReady} className={ctrl}>
            <option value="">Sin asignar</option>
            {assignees.map((person) => (
              <option key={person.userId} value={person.userId}>
                {person.name}
              </option>
            ))}
          </select>
          <input type="date" name="dueAt" disabled={!tableReady} className={ctrl} title="Vence" />
        </div>
      ) : null}
      <input
        name="note"
        required
        maxLength={400}
        placeholder="Nota del seguimiento"
        disabled={!tableReady}
        className={ctrl}
      />
    </>
  );
}
