export type PendingApprovalsDraftFormFieldsProps = {
  title: string;
  setTitle: (value: string) => void;
  body: string;
  setBody: (value: string) => void;
  cta: string;
  setCta: (value: string) => void;
  canApproveCatalog: boolean;
};