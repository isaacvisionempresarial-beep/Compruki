"use client";

export function AccountProfileSectionHeader({ email }: { email: string }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Perfil</p>
        <h2 className="mt-0.5 text-base font-bold">Datos de contacto</h2>
        <p className="mt-1 truncate text-sm text-muted">{email}</p>
      </div>
      <span className="shrink-0 rounded-[8px] bg-accent/15 px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">
        Sesión
      </span>
    </div>
  );
}
