import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experiencia" className="relative py-24 sm:py-32 border-t border-border overflow-hidden">
      <div className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Trajetória"
          title="Experiência Profissional"
          align="left"
        />

        <div className="relative flex flex-col gap-10">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border hidden sm:block" />

          {experiences.map((exp, index) => (
            <FadeIn key={exp.year} delay={index * 0.1} className="relative sm:pl-12">
              <span className="absolute left-0 top-1.5 hidden sm:flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>

              <div className="rounded-2xl border border-border bg-background-elevated p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                    {exp.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold">{exp.role}</h3>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-muted">
                      <CheckCircle2 size={18} className="text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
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
