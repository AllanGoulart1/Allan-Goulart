import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="habilidades" className="relative py-24 sm:py-32 border-t border-border overflow-hidden">
      <div className="absolute top-1/2 -left-32 h-80 w-80 -translate-y-1/2 rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Stack técnica"
          title="Habilidades & Tecnologias"
          description="Ferramentas e tecnologias que utilizo no dia a dia para entregar produtos digitais robustos, escaláveis e de alta performance."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, index) => (
            <FadeIn key={group.title} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-background-elevated p-6 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
                <h3 className="text-lg font-semibold mb-4 text-foreground">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
