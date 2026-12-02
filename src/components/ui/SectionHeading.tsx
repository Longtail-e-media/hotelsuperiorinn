// Eyebrow + big serif title used at the top of every section.
export default function SectionHeading({
  sub, title, align = "center", tone = "dark", as: Tag = "h2", className = "",
}: {
  sub?: string;
  title: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : "text-left"} ${className}`}>
      {sub && (
        <div
          className={`mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${
            tone === "light" ? "text-[#e0b252]" : "text-brass-text"
          }`}
        >
          <span className="h-px w-7 bg-current" aria-hidden="true" />
          {sub}
          {center && <span className="h-px w-7 bg-current" aria-hidden="true" />}
        </div>
      )}
      <Tag
        className={`font-heading text-[clamp(32px,4.2vw,52px)] font-medium uppercase leading-[1.12] tracking-[0.02em] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </Tag>
    </div>
  );
}
