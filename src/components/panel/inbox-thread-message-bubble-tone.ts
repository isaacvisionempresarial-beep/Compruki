export function inboxBubbleTone(outbound: boolean, failed: boolean, bot: boolean) {
  if (!outbound) return "bg-card text-ink shadow-[0_0_0_1px_var(--color-line)]";
  if (failed) return "bg-[#7f1d1d] text-on-dark";
  return bot ? "bg-ink text-canvas" : "bg-primary text-on-dark";
}
