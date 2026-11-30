export function ConnectionsDomainPanel({
  plannedDomain,
  siteUrl,
  oauthCallback,
  storeHome,
}: {
  plannedDomain: string;
  siteUrl: string | null;
  oauthCallback: string;
  storeHome: string;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="dominio-publico">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dominio</p>
      <h2 id="dominio-publico" className="mt-0.5 text-sm font-semibold">
        Dominio público previsto
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Cuando Dropi pida URLs de redirección OAuth, usaremos este dominio. Comprarlo no conecta Dropi solo.
      </p>
      <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
        <div className="rounded-[10px] border border-line px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dominio</dt>
          <dd className="mt-0.5 font-semibold tabular-nums">{plannedDomain}</dd>
        </div>
        <div className="rounded-[10px] border border-line px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Origen actual</dt>
          <dd className="mt-0.5 font-semibold break-all">
            {siteUrl ?? "Falta NEXT_PUBLIC_SITE_URL (sigue el piloto local/Vercel)"}
          </dd>
        </div>
        <div className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Callback OAuth (previsto)</dt>
          <dd className="mt-0.5 font-semibold break-all tabular-nums">{oauthCallback}</dd>
        </div>
        <div className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda pública</dt>
          <dd className="mt-0.5 font-semibold break-all tabular-nums">{storeHome}</dd>
        </div>
      </dl>
    </section>
  );
}