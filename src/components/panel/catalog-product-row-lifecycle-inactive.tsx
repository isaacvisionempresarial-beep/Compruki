export function CatalogRowLifecycleInactive({ message }: { message: string | null }) {
  return <span className="text-xs font-semibold text-muted">{message ?? "Inactivo"}</span>;
}