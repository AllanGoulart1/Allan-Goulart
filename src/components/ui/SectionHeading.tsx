import { FadeIn } from "@/components/ui/FadeIn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <FadeIn className={`flex flex-col ${alignment} gap-4 mb-12 sm:mb-16`}>
      <span className="text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-2xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted text-base sm:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
