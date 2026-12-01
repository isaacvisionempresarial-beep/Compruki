import Image from "next/image";
import { BrandLogo } from "@/components/brand/brand-logo";

export function LoginDesktopHeroPanel() {
  return (
    <section className="login-hero relative hidden overflow-hidden text-on-dark lg:flex" aria-label="Presentación">
      <Image
        src="/brand/login-hero.jpg"
        alt=""
        fill
        priority
        sizes="58vw"
        className="login-hero-photo object-cover"
      />
      <div className="login-hero-veil absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-10 py-12 text-center xl:px-14">
        <BrandLogo
          onDark
          priority
          className="login-hero-logo h-[4.75rem] max-w-[min(88%,28rem)] object-center drop-shadow-[0_12px_28px_rgb(0_0_0/0.35)] xl:h-[5.5rem] xl:max-w-[32rem]"
        />
        <div className="mt-8 max-w-lg">
          <p className="store-display text-[2.35rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-balance xl:text-[2.65rem]">
            Vende claro. Atiende rápido.
          </p>
          <p className="mx-auto mt-3 max-w-[38ch] text-sm leading-6 text-on-dark/88">
            Catálogo, pedidos, clientes y WhatsApp en un solo panel para tu comercio.
          </p>
          <p className="mt-5 text-[11px] font-semibold tracking-[0.08em] text-on-dark-muted uppercase">
            Colombia · COMPRUKÍ
          </p>
        </div>
      </div>
    </section>
  );
}
