import type { Metadata } from "next";
import { privacyDescription, privacyHeroCopy } from "@/app/tienda/privacidad/privacidad-content";
import { PrivacyNav } from "@/app/tienda/privacidad/privacidad-nav";
import { PrivacySections } from "@/app/tienda/privacidad/privacidad-sections";

export const metadata: Metadata = {
  title: "Privacidad",
  description: privacyDescription,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Privacidad · COMPRUKI",
    description: privacyDescription,
    url: "/tienda/privacidad",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacidad · COMPRUKI",
    description: privacyDescription,
  },
};

export default function PrivacyPage() {
  return (
    <div className="space-y-3">
      <section className="store-hero store-rise relative overflow-hidden rounded-[18px] border border-line bg-card">
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" />
        <div className="relative z-10 p-3.5 sm:p-4">
          <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Legal</p>
          <h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">
            Política de privacidad
          </h1>
          <p className="mt-1.5 max-w-xl text-sm leading-5 text-muted">{privacyHeroCopy}</p>
        </div>
      </section>

      <PrivacySections />
      <PrivacyNav />
    </div>
  );
}
