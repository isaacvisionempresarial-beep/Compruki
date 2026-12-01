"use client";

import Link from "next/link";
import { driftLinkTitle } from "@/components/panel/catalog-shared";
import { orderFocusHref } from "@/lib/store-order";

export function CatalogProductRowDrift({
  drift,
}: {
  drift: {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  };
}) {
  return (
    <div className="mt-1 text-xs leading-5 text-warning">
      <p>{drift.note}</p>
      {drift.plan ? <p className="mt-1">{drift.plan}</p> : null}
      {drift.preview ? <p className="mt-1">{drift.preview}</p> : null}
      {drift.outside ? <p className="mt-1">{drift.outside}</p> : null}
      {drift.numbers.length > 0 ? (
        <p className="mt-0.5">
          {drift.numbers.map((number) => (
            <Link
              key={number}
              href={orderFocusHref(number)}
              title={driftLinkTitle(number, drift)}
              className="mr-2 font-semibold text-accent-strong"
            >
              {number}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}