const label = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";

export function ConnectionsDomainPanelFields({ plannedDomain, siteUrl, oauthCallback, storeHome }: { plannedDomain: string; siteUrl: string | null; oauthCallback: string; storeHome: string }) {
  return (
    <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
      <div className="rounded-[10px] border border-line px-3 py-2"><dt className={label}>Dominio</dt><dd className="mt-0.5 font-semibold tabular-nums">{plannedDomain}</dd></div>
      <div className="rounded-[10px] border border-line px-3 py-2"><dt className={label}>Origen actual</dt><dd className="mt-0.5 font-semibold break-all">{siteUrl ?? "Falta NEXT_PUBLIC_SITE_URL (sigue el piloto local/Vercel)"}</dd></div>
      <div className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2"><dt className={label}>Callback OAuth (previsto)</dt><dd className="mt-0.5 font-semibold break-all tabular-nums">{oauthCallback}</dd></div>
      <div className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2"><dt className={label}>Tienda pública</dt><dd className="mt-0.5 font-semibold break-all tabular-nums">{storeHome}</dd></div>
    </dl>
  );
}
