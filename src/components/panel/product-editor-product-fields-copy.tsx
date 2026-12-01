"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";
import { ProductEditorProductFieldsCopyAnswers } from "@/components/panel/product-editor-product-fields-copy-answers";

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
      <ProductEditorProductFieldsCopyAnswers answers={answers} setAnswers={setAnswers} />
    </>
  );
}
