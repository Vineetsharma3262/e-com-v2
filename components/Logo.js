import { site } from "@/lib/site";

export function Logo({ tone = "ink", withWord = true, className = "" }) {
  const word = tone === "light" ? "text-paper" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 ${tone === "light" ? "text-saffron" : "text-accent"}`} aria-hidden>
        <path d="M12 1.5 14.2 9.8 22.5 12 14.2 14.2 12 22.5 9.8 14.2 1.5 12 9.8 9.8 12 1.5Z" fill="currentColor" />
      </svg>
      {withWord ? (
        <span className={`font-serif text-[1.85rem] font-medium leading-none tracking-[0.18em] uppercase ${word}`}>{site.name}</span>
      ) : null}
    </span>
  );
}
