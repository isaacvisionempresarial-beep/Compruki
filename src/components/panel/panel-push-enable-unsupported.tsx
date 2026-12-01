export function PanelPushEnableUnsupported({ compact }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href="/panel/ajustes#avisos"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-2.5 text-sm font-semibold text-muted hover:bg-subtle"
        title="Este navegador no admite push. Abre Configuración para ver el detalle."
      >
        Avisos
      </a>
    );
  }
  return (
    <p className="text-sm text-muted">
      Este navegador no admite avisos push. Prueba Chrome o Edge en escritorio, o añade la app a la
      pantalla de inicio en el móvil.
    </p>
  );
}