"use client";

import Link from "next/link";
import { cx } from "@/lib/cx";
import type { DashboardOpsCard } from "@/components/panel/dashboard-shared";

export function DashboardOpsPanel({ cards }: { cards: DashboardOpsCard[] }) {
  if (cards.length === 0) return null;
  return (
    <section className="mt-3" aria-label="WhatsApp y CRM">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5 hover:bg-subtle"
          >
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{card.label}</p>
            <p
              className={cx(
                "mt-1 text-xl font-extrabold tabular-nums",
                card.tone === "danger" ? "text-danger" : card.tone === "warn" ? "text-warning" : "text-ink",
              )}
            >
              {card.value}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}