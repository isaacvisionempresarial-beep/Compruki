import type { CustomersScreenProps } from "@/components/panel/customers-screen-props";
import { customersAssigneeLabel } from "@/components/panel/customers-screen-assignee";
import type { useCustomersScreenState } from "@/components/panel/customers-screen-state";

type State = ReturnType<typeof useCustomersScreenState>;

export function customersScreenBodyProps(props: CustomersScreenProps, state: State) {
  const {
    accounts = [],
    contacts,
    openTasks,
    assignees = [],
    tableReady,
    pipelineReady = true,
    crmProReady = false,
    priority = null,
    ag07Enabled = true,
    canOpenInbox = true,
  } = props;

  return {
    accounts,
    openTasks,
    filteredTasks: state.filteredTasks,
    visibleContacts: state.visibleContacts,
    contacts,
    byStage: state.byStage,
    pipelineReady,
    crmProReady,
    assignees,
    assigneeLabel: (id: string) => customersAssigneeLabel(assignees, id),
    canOpenInbox,
    boardFilter: state.boardFilter,
    tableReady,
    priority,
    ag07Enabled,
  };
}
