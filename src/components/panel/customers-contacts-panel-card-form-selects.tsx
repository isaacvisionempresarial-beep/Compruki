import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { crmCtrl as ctrl, type CrmAssignee } from "@/components/panel/customers-screen-shared";
import { CustomersContactsPanelCardFormAssign } from "@/components/panel/customers-contacts-panel-card-form-assign";

export function CustomersContactsPanelCardFormSelects({ assignees, tableReady, crmProReady }: { assignees: CrmAssignee[]; tableReady: boolean; crmProReady: boolean }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-1.5">
        <select name="stage" defaultValue="nuevo" disabled={!tableReady} className={ctrl}>{FOLLOWUP_OPEN_STAGES.map((stage) => <option key={stage.id} value={stage.id}>{stage.label}</option>)}</select>
        <select name="priority" defaultValue="normal" disabled={!tableReady || !crmProReady} className={ctrl}>
          <option value="low">Baja</option><option value="normal">Normal</option><option value="high">Alta</option>
        </select>
      </div>
      {crmProReady ? <CustomersContactsPanelCardFormAssign assignees={assignees} tableReady={tableReady} /> : null}
    </>
  );
}
