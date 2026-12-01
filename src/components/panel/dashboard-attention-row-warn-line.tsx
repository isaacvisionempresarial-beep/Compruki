export function DashboardAttentionRowWarnLine({ text }: { text?: string | null }) {
  if (!text) return null;
  return (
    <span className="mt-0.5 block text-xs leading-5 text-warning" title={text}>
      {text}
    </span>
  );
}
