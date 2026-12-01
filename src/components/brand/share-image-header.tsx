import { BrandMark } from "@/components/brand/mark";
export const shareCol = { display: "flex", flexDirection: "column" } as const;
export function ShareImageHeader({ eyebrow }: { eyebrow: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <BrandMark size={72} centered />
      <div style={{ ...shareCol, gap: 6 }}>
        <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em" }}>COMPRUKI</div>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#087d70" }}>{eyebrow}</div>
      </div>
    </div>
  );
}
