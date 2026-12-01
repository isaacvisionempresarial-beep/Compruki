"use client";

import { ContentCreatorPanelBody } from "@/components/panel/content-creator-panel-body";
import { ContentCreatorGenerateForm } from "@/components/panel/content-creator-panel-generate";
import { ContentCreatorSavedList } from "@/components/panel/content-creator-saved-list";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";

export function ContentCreatorPanel({
  products,
  selectedSku,
  facts,
  drafts,
  saved,
  preserveQuery = "",
  preserveCategory = "",
  enabled = true,
  canTurnOn = false,
}: {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  facts: ProductFacts | null;
  drafts: ContentDraft[];
  saved: SavedContentDraft[];
  preserveQuery?: string;
  preserveCategory?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="creador">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Borradores</p>
      <h2 id="creador" className="mt-0.5 text-base font-bold">
        Creador de contenido
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-03: si OpenAI responde, arma borradores con el modelo; si no, usa plantilla. Solo hechos del catálogo.
        Generar o guardar deja corrida en el historial. Generar no publica. Guardar no cambia el
        precio de la ficha.{" "}
        {canTurnOn
          ? "El borrador espera tu aprobación para escribirse en el catálogo."
          : "No escribe el catálogo. Lo aprueba el propietario."}
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-03 está apagado. Actívalo en Presupuesto y activación."
            : "AG-03 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <ContentCreatorGenerateForm
        products={products}
        selectedSku={selectedSku}
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        enabled={enabled}
      />

      <ContentCreatorPanelBody
        selectedSku={selectedSku}
        facts={facts}
        drafts={drafts}
        enabled={enabled}
      />

      <ContentCreatorSavedList saved={saved} />
    </section>
  );
}
