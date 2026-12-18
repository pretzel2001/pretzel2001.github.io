import type { ReactNode } from "react";
import { Reveal } from "@/components/motion";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <span className="eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {description ? (
        <p className={`section-lead ${align === "center" ? "mx-auto" : ""}`}>{description}</p>
      ) : null}
    </Reveal>
  );
}
