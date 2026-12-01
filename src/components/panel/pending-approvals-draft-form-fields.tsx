"use client";

import { PendingApprovalsDraftFormFieldsCta } from "@/components/panel/pending-approvals-draft-form-fields-cta";
import { pendingApprovalsDraftFormFieldClasses } from "@/components/panel/pending-approvals-draft-form-fields-derived";
import type { PendingApprovalsDraftFormFieldsProps } from "@/components/panel/pending-approvals-draft-form-fields-props";
import { PendingApprovalsDraftFormFieldsText } from "@/components/panel/pending-approvals-draft-form-fields-text";

export function PendingApprovalsDraftFormFields({
  title,
  setTitle,
  body,
  setBody,
  cta,
  setCta,
  canApproveCatalog,
}: PendingApprovalsDraftFormFieldsProps) {
  const { input: inputClass, area: areaClass } = pendingApprovalsDraftFormFieldClasses(canApproveCatalog);

  return (
    <>
      <PendingApprovalsDraftFormFieldsText
        title={title}
        setTitle={setTitle}
        body={body}
        setBody={setBody}
        canApproveCatalog={canApproveCatalog}
        inputClass={inputClass}
        areaClass={areaClass}
      />
      <PendingApprovalsDraftFormFieldsCta
        cta={cta}
        setCta={setCta}
        canApproveCatalog={canApproveCatalog}
        inputClass={inputClass}
      />
    </>
  );
}