export function Mark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill={onDark ? "#39415C" : "#222638"} />
      <path fill="#25C7A5" d="M8 21h3.4v-6.2H8V21Zm6.3 0h3.4V9.2h-3.4V21Zm6.3 0H24v-4.4h-3.4V21Z" />
    </svg>
  );
}
