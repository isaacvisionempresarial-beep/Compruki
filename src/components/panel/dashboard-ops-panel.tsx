"use client";

import { DashboardOpsPanelCard } from "@/components/panel/dashboard-ops-panel-card";
import type { DashboardOpsCard } from "@/components/panel/dashboard-shared";

export function DashboardOpsPanel({ cards }: { cards: DashboardOpsCard[] }) {
  if (cards.length === 0) return null;
  return (
    <section className="mt-3" aria-label="WhatsApp y CRM">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((card) => <DashboardOpsPanelCard key={card.label} card={card} />)}
      </div>
    </section>
  );
}
