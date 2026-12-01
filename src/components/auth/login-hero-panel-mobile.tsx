import Image from "next/image";
import { BrandLogo } from "@/components/brand/brand-logo";

export function LoginMobileHeroPanel() {
  return (
    <div className="login-mobile-hero relative h-52 overflow-hidden sm:h-60 lg:hidden">
      <Image
        src="/brand/login-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="login-hero-veil absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-5 text-center text-on-dark">
        <BrandLogo
          onDark
          priority
          className="login-hero-logo h-12 max-w-[min(86%,18rem)] object-center drop-shadow-[0_10px_22px_rgb(0_0_0/0.35)] sm:h-14 sm:max-w-[20rem]"
        />
        <p className="store-display mt-4 max-w-[16ch] text-[1.45rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[1.6rem]">
          Vende claro. Atiende rápido.
        </p>
      </div>
    </div>
  );
}
