export type OrderMessageDraftPanelToolsProps = {
  copied: "ok" | "fail" | null;
  waHref: string | null;
  onCopy: () => void;
};