"use client";

export function PhotoCarouselChevron({
  direction,
  small = false,
}: {
  direction: "left" | "right";
  small?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={small ? "h-4 w-4" : "h-5 w-5"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? <path d="M14.5 6.5 8.5 12l6 5.5" /> : <path d="M9.5 6.5 15.5 12l-6 5.5" />}
    </svg>
  );
}
