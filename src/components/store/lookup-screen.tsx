"use client";
import { LookupScreenHero } from "@/components/store/lookup-screen-hero";
import { LookupScreenFormBound } from "@/components/store/lookup-screen-form-bound";
import { LookupScreenNav } from "@/components/store/lookup-screen-nav";
export function LookupScreen() {
  return (
    <div className="mx-auto max-w-xl space-y-3">
      <LookupScreenHero />
      <LookupScreenFormBound />
      <LookupScreenNav />
    </div>
  );
}
