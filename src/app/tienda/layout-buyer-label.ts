export function buyerLabel(displayName: string, email: string) {
  const first = displayName.trim().split(/\s+/).filter(Boolean)[0];
  if (first) return first.slice(0, 18);
  const local = email.split("@")[0]?.trim();
  return (local || "Cuenta").slice(0, 18);
}
