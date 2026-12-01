export function catalogDriftSheetCopy(text: string, setCopied: (value: "ok" | "fail") => void) {
  const node = document.getElementById("catalogo-fichas-distintas");
  if (!(node instanceof HTMLTextAreaElement)) return;
  node.focus();
  node.select();
  let copiedByCommand = false;
  try {
    copiedByCommand = document.execCommand("copy");
  } catch {
    copiedByCommand = false;
  }
  if (copiedByCommand) {
    setCopied("ok");
    return;
  }
  void navigator.clipboard.writeText(text).then(
    () => setCopied("ok"),
    () => setCopied("fail"),
  );
}