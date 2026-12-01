import { crmCtrl as ctrl, type CrmAssignee } from "@/components/panel/customers-screen-shared";

export function CustomersContactsPanelCardFormAssign({ assignees, tableReady }: { assignees: CrmAssignee[]; tableReady: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      <select name="assignedTo" defaultValue="" disabled={!tableReady} className={ctrl}>
        <option value="">Sin asignar</option>
        {assignees.map((person) => <option key={person.userId} value={person.userId}>{person.name}</option>)}
      </select>
      <input type="date" name="dueAt" disabled={!tableReady} className={ctrl} title="Vence" />
    </div>
  );
}
