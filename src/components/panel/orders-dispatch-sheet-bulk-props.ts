export type DispatchSheetBulkProps = {
  text: string;
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, value: string) => void;
};