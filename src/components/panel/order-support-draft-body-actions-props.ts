export type OrderSupportDraftBodyActionsProps = {
  copied: "ok" | "fail" | null;
  waHref: string | null;
  onCopyNote: () => void;
};