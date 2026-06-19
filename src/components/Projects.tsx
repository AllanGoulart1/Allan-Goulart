import { ExternalLink, ImageOff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section
      id="projetos"
      className="relative py-24 sm:py-32 border-t border-border overflow-hidden"
      style={{
        backgroundColor: "#0b1f17",
        "--background": "#0b1f17",
        "--foreground": "#ffffff",
        "--muted": "#9cb3a8",
        "--background-elevated": "#15803d1a",
        "--border": "#ffffff1a",
      } as React.CSSProperties}
    >
      <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos"
          description="Em breve, novos projetos desenvolvidos por mim serão apresentados aqui, com detalhes técnicos, demonstrações e código-fonte."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 0.08}>
              <div className="group h-full flex flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
                <div className="flex aspect-video items-center justify-center bg-background border-b border-border text-muted">
                  <ImageOff size={32} />
                </div>

                <div className="flex flex-col flex-1 gap-3 p-6">
                  <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                  <p className="text-muted leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted/50 cursor-not-allowed">
                      <ExternalLink size={16} />
                      Demonstração
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted/50 cursor-not-allowed">
                      <GithubIcon width={16} height={16} />
                      GitHub
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
