import { Globe, Rocket, LayoutGrid, Plug, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { services } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Globe,
  Rocket,
  LayoutGrid,
  Plug,
};

export function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32 border-t border-border overflow-hidden">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="O que eu faço"
          title="Serviços"
          description="Soluções pensadas para gerar resultado real: mais visibilidade, mais leads e mais eficiência para o seu negócio."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <FadeIn key={service.title} delay={index * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-background-elevated p-6 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted leading-relaxed">{service.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
