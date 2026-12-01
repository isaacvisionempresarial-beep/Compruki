import { ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";

export function CustomerSizeFormLineRow({ line, photoCount }: { line: CustomerOrder["lines"][number]; photoCount: number }) {
  return (
    <div className={`flex items-center gap-3 ${photoCount > 1 ? "mt-3" : ""}`}>
      <ProductThumb sku={line.sku} show={photoCount === 1} />
      <span className="min-w-0 flex-1">{line.title} · {line.quantity}</span>
      <span className="tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
    </div>
  );
}
