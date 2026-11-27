import Link from "next/link";

export function SectionHead({ title, href, cta }: { title: string; href?: string; cta?: string }) {
  return (
    <div className="section-head">
      <h2 className="section-head__title">{title}</h2>
      {href && (
        <Link href={href} className="section-head__cta">
          {cta ?? "View all"} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}
