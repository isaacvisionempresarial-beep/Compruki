import { closeSheetCopyFallback } from "@/components/panel/close-sheet-copy-fallback";

export async function closeSheetCopyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return closeSheetCopyFallback(text);
  }
}
