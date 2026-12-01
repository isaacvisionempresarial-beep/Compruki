"use client";

import { CustomersScreenBody } from "@/components/panel/customers-screen-body";
import { CustomersScreenHeader } from "@/components/panel/customers-screen-header";
import type { CustomersScreenProps } from "@/components/panel/customers-screen-props";
import { customersScreenBodyProps } from "@/components/panel/customers-screen-view-body-props";
import type { useCustomersScreenState } from "@/components/panel/customers-screen-state";

type State = ReturnType<typeof useCustomersScreenState>;

export function CustomersScreenView({
  props,
  state,
}: {
  props: CustomersScreenProps;
  state: State;
}) {
  const {
    tableReady,
    pipelineReady = true,
    crmProReady = false,
    flash = null,
    error = null,
    policyError = null,
    canOpenInbox = true,
  } = props;

  return (
    <div className="mx-auto max-w-[1600px] pb-6">
      <CustomersScreenHeader
        filterCounts={state.filterCounts}
        boardFilter={state.boardFilter}
        setBoardFilter={state.setBoardFilter}
        canOpenInbox={canOpenInbox}
        tableReady={tableReady}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        flash={flash}
        error={error}
        policyError={policyError}
      />
      <CustomersScreenBody {...customersScreenBodyProps(props, state)} />
    </div>
  );
}
