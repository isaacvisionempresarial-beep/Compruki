import Link from "next/link";

export function SettingsToolsNav() {
  return (
    <nav aria-label="Herramientas" className="mt-4 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <Link
        href="/ingresar?modo=nueva-clave"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Cambiar contraseña
      </Link>
      <Link
        href="/tienda"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Abrir tienda
      </Link>
      <Link
        href="/panel/agentes"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Centro de agentes
      </Link>
      <Link
        href="/panel/agentes#saas"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Guía de alta (AG-10)
      </Link>
      <Link
        href="/panel/whatsapp"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        WhatsApp Meta
      </Link>
      <a
        href="/api/health"
        target="_self"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Ver /api/health
      </a>
    </nav>
  );
}