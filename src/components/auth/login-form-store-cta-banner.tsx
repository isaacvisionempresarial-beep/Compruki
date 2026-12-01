import { BrandLogo } from "@/components/brand/brand-logo";

export function LoginStoreCtaBanner() {
  return (
    <span className="flex items-center gap-3 bg-[linear-gradient(120deg,#222638_0%,#2c334c_55%,#1f6f5c_140%)] px-4 py-3.5">
      <BrandLogo onDark className="h-8 max-w-[10.5rem]" />
      <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary-dark transition-transform group-hover:translate-x-0.5">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
