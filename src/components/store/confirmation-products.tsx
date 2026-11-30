"use client";

import { useActionState, useState } from "react";
import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { lineName, payableTotalLabel, type CustomerOrder } from "@/lib/store-order";
import { chooseCustomerSizeAction } from "@/server/customer-lookup";
import {
  fieldClass,
  photosOf,
  selectClass,
  sizeInitial,
  type CustomerImages,
  type CustomerSizeChoice,
} from "@/components/store/confirmation-shared";

export function ProductList({ order, images }: { order: CustomerOrder; images: CustomerImages[] }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
      <ul className="mt-2 space-y-2 text-sm">
        {order.lines.map((line) => {
          const photos = photosOf(images, line.sku);
          return (
            <li key={`${line.sku}:${line.variant ?? ""}`}>
              <LinePhotos sku={line.sku} title={line.title} images={photos} />
              <div className={`flex items-center gap-2.5 ${photos.length > 1 ? "mt-2" : ""}`}>
                <ProductThumb sku={line.sku} show={photos.length === 1} />
                <span className="min-w-0 flex-1 leading-5">
                  <span className="font-semibold">{lineName(line)}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {line.quantity} × {formatCop(line.unitPrice)}
                  </span>
                </span>
                <span className="font-semibold tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-sm font-extrabold">
        <span>{payableTotalLabel(order.status)}</span>
        <span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
    </section>
  );
}

export function CustomerProducts({
  order,
  token,
  images,
  sizes,
}: {
  order: CustomerOrder;
  token: string;
  images: CustomerImages[];
  sizes: CustomerSizeChoice[];
}) {
  const choices = order.lines.map(
    (line) => sizes.find((item) => item.sku === line.sku && item.sizeKind && item.variants.length > 0) ?? null,
  );
  if (!choices.some(Boolean)) return <ProductList order={order} images={images} />;

  return <CustomerSizeForm order={order} token={token} images={images} choices={choices} />;
}

export function CustomerSizeForm({
  order,
  token,
  images,
  choices,
}: {
  order: CustomerOrder;
  token: string;
  images: CustomerImages[];
  choices: Array<CustomerSizeChoice | null>;
}) {
  const [state, action, pending] = useActionState(chooseCustomerSizeAction, sizeInitial);
  const [picked, setPicked] = useState(order.lines.map((line) => line.variant ?? ""));
  const kinds = choices.flatMap((choice) => (choice ? [choice.sizeKind] : []));
  const onlySize = kinds.every((kind) => kind === "tamano");
  const onlyFit = kinds.every((kind) => kind === "talla");
  const saveLabel = onlySize ? "Guardar tamaño" : onlyFit ? "Guardar talla" : "Guardar talla o tamaño";
  const incomplete = choices.some((choice, index) => choice && !choice.variants.includes(picked[index] ?? ""));
  const unchanged = order.lines.every((line, index) => (picked[index] ?? "") === (line.variant ?? ""));
  const canSave = !incomplete && !unchanged;
  const wasMissing = choices.some(
    (choice, index) => choice && !choice.variants.includes(order.lines[index]?.variant ?? ""),
  );
  const preview = canSave
    ? order.lines
        .map((line, index) => {
          const choice = choices[index];
          if (!choice) return "";
          return `${line.title}: ${sizeChoiceLabel(choice.sizeKind, picked[index] ?? "")}`;
        })
        .filter(Boolean)
        .join(". ")
    : "";
  const hint = onlySize
    ? "Mientras sigue pendiente, puedes cambiar el tamaño. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado."
    : onlyFit
      ? "Mientras sigue pendiente, puedes cambiar la talla. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado."
      : "Mientras sigue pendiente, puedes cambiar la talla o el tamaño. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado.";

  return (
    <form action={action} className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <h2 className="mt-0.5 text-sm font-semibold">Productos</h2>
      <ul className="mt-2 space-y-2">
        {order.lines.map((line, index) => {
          const choice = choices[index];
          return (
            <li key={`${line.sku}:${line.variant ?? ""}:${index}`} className="text-sm">
              <input type="hidden" name="sku" value={line.sku} />
              <input type="hidden" name="variant" value={line.variant ?? ""} />
              <LinePhotos sku={line.sku} title={line.title} images={photosOf(images, line.sku)} />
              <div className={`flex items-center gap-3 ${photosOf(images, line.sku).length > 1 ? "mt-3" : ""}`}>
                <ProductThumb sku={line.sku} show={photosOf(images, line.sku).length === 1} />
                <span className="min-w-0 flex-1">
                  {line.title} · {line.quantity}
                </span>
                <span className="tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
              </div>
              {choice ? (
                <label className="mt-2 block font-semibold" htmlFor={`linea-talla-${index}`}>
                  {choice.sizeKind === "tamano" ? "Tamaño" : "Talla"}
                  <select
                    id={`linea-talla-${index}`}
                    title={choice.sizeKind === "tamano" ? "Elegirlo no cambia el total guardado ni cobra." : "Elegirla no cambia el total guardado ni cobra."}
                    name="next"
                    value={picked[index] ?? ""}
                    onChange={(event) =>
                      setPicked((current) => current.map((item, position) => (position === index ? event.target.value : item)))
                    }
                    className={`mt-1 ${fieldClass}`}
                  >
                    <option value="">{choice.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
                    {choice.variants.map((name) => (
                      <option key={name} value={name}>
                        {sizeChoiceLabel(choice.sizeKind, name)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <input type="hidden" name="next" value={line.variant ?? ""} />
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex justify-between border-t border-line pt-3 font-extrabold">
        <span>Total al recibir</span>
        <span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">{hint}</p>
      {preview ? (
        <p className="mt-2 text-sm leading-5 text-ink">
          Si guardas, queda así: {preview}. El total guardado sigue en {formatCop(order.total)}.
          {wasMissing
            ? onlySize
              ? " Con el tamaño anotado, la tienda puede confirmarlo."
              : onlyFit
                ? " Con la talla anotada, la tienda puede confirmarlo."
                : " Con la talla o el tamaño anotado, la tienda puede confirmarlo."
            : ""}
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardarla no cambia el total guardado ni cobra."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : saveLabel}
        </button>
      </nav>
    </form>
  );
}
