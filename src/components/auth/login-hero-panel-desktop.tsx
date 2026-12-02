import Image from "next/image";
import { LoginDesktopHeroContent } from "@/components/auth/login-hero-panel-desktop-content";
export function LoginDesktopHeroPanel() {
  return (
    <section className="login-hero relative hidden overflow-hidden text-on-dark lg:flex" aria-label="Presentación">
      <Image src="/brand/login-hero.jpg" alt="" fill priority sizes="58vw" className="login-hero-photo object-cover" />
      <div className="login-hero-veil absolute inset-0" aria-hidden="true" />
      <LoginDesktopHeroContent />
    </section>
  );
}
