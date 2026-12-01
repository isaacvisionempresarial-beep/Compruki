"use client";

import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
import type { CustomersScreenBodyProps } from "@/components/panel/customers-screen-body-props";

export function CustomersScreenBodyTail({
  accounts,
  visibleContacts,
  contacts,
  assignees,
  tableReady,
  crmProReady,
  boardFilter,
  canOpenInbox,
  priority,
  ag07Enabled,
}: CustomersScreenBodyProps) {
  return (
    <>
      <CustomersPriorityPanel
        priority={priority}
        ag07Enabled={ag07Enabled}
        tableReady={tableReady}
        boardFilter={boardFilter}
        canOpenInbox={canOpenInbox}
      />

      <CustomersContactsPanel
        contacts={visibleContacts}
        allContactsEmpty={contacts.length === 0}
        assignees={assignees}
        tableReady={tableReady}
        crmProReady={crmProReady}
        boardFilter={boardFilter}
        canOpenInbox={canOpenInbox}
      />

      <CustomersAccountsPanel accounts={accounts} />
    </>
  );
}