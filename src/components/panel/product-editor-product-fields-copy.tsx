"use client";

import type { Dispatch, SetStateAction } from "react";
import { AnswersBuyerPreview, Field, inputClass } from "@/components/panel/product-editor-shared";

export function ProductEditorProductFieldsCopy({
  description,
  setDescription,
  highlights,
  setHighlights,
  answers,
  setAnswers,
}: {
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  highlights: string;
  setHighlights: Dispatch<SetStateAction<string>>;
  answers: string;
  setAnswers: Dispatch<SetStateAction<string>>;
}) {
  return (
    <>
      <div className="mt-2 grid gap-2 xl:grid-cols-2">
        <Field label="Descripción" htmlFor="description">
          <textarea
            id="description"
            name="description"
            rows={3}
            value={description}
            maxLength={2000}
            className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
            onChange={(event) => setDescription(event.target.value)}
          />
        </Field>
        <Field label="Beneficios" htmlFor="highlights" hint="Una idea por línea">
          <textarea
            id="highlights"
            name="highlights"
            rows={3}
            value={highlights}
            maxLength={2000}
            className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
            onChange={(event) => setHighlights(event.target.value)}
          />
        </Field>
      </div>
      <details className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-1.5">
        <summary className="cursor-pointer text-[11px] font-semibold text-ink">Respuestas para comprador / bot</summary>
        <div className="mt-1.5 pb-1">
          <Field label="P: pregunta · R: respuesta" htmlFor="answers">
            <textarea
              id="answers"
              name="answers"
              rows={3}
              value={answers}
              maxLength={2000}
              className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
              onChange={(event) => setAnswers(event.target.value)}
            />
          </Field>
          <AnswersBuyerPreview answers={answers} />
        </div>
      </details>
    </>
  );
}