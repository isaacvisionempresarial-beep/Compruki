import Link from "next/link";

const linkClass =
  "inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle";

export function SettingsToolsNavLinks() {
  return (
    <>
      <Link href="/ingresar?modo=nueva-clave" target="_self" className={linkClass}>
        Cambiar contraseña
      </Link>
      <Link href="/tienda" target="_self" className={linkClass}>
        Abrir tienda
      </Link>
      <Link href="/panel/agentes" target="_self" className={linkClass}>
        Centro de agentes
      </Link>
      <Link href="/panel/agentes#saas" target="_self" className={linkClass}>
        Guía de alta (AG-10)
      </Link>
      <Link href="/panel/whatsapp" target="_self" className={linkClass}>
        WhatsApp Meta
      </Link>
      <a href="/api/health" target="_self" className={linkClass}>
        Ver /api/health
      </a>
    </>
  );
}