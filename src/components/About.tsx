import { Building2, Network, Code2, GitBranch, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlowCard } from "@/components/ui/GlowCard";
import { aboutBadge, aboutHeading, aboutParagraph, aboutHighlights } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Building2,
  Network,
  Code2,
  GitBranch,
};

export function About() {
  return (
    <section
      id="sobre"
      className="relative py-24 sm:py-32 border-t border-border overflow-hidden"
      style={{
        backgroundColor: "#0b1f17",
        "--foreground": "#ffffff",
        "--muted": "#9cb3a8",
        "--background-elevated": "#15803d1a",
        "--border": "#ffffff1a",
      } as React.CSSProperties}
    >
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Sobre"
          description="O que eu construo hoje e onde gero valor no desenvolvimento."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <FadeIn className="lg:col-span-2 flex flex-col gap-6">
            <span className="inline-flex w-fit items-center rounded-full border border-border bg-background-elevated px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {aboutBadge}
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-snug">
              {aboutHeading}
            </h3>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {aboutParagraph}
            </p>
          </FadeIn>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutHighlights.map((item, index) => {
              const Icon = icons[item.icon];
              return (
                <FadeIn key={item.title} delay={index * 0.08}>
                  <GlowCard className="h-full rounded-2xl border border-border bg-background-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={22} />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-white">{item.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </GlowCard>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
