import { sections } from "@/app/tienda/privacidad/privacidad-content";
export function PrivacySectionsList() {
  return (
    <ul className="mt-3 space-y-3">
      {sections.map((item) => (
        <li key={item.title} className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
          <p className="text-sm font-semibold">{item.title}</p>
          <p className="mt-1 text-sm leading-5 text-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
