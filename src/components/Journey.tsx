"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Layers,
  Target,
  Plug,
  GitBranch,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { experiences, education, differentials } from "@/lib/data";

type TabKey = "experiencia" | "formacao" | "diferenciais";

const tabs: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: "experiencia", label: "Experiência", icon: Briefcase },
  { key: "formacao", label: "Formação", icon: GraduationCap },
  { key: "diferenciais", label: "Diferenciais", icon: Sparkles },
];

const differentialIcons: Record<string, LucideIcon> = {
  Layers,
  Target,
  Plug,
  GitBranch,
  GraduationCap,
  MessageSquare,
};

export function Journey() {
  const [active, setActive] = useState<TabKey>("experiencia");

  return (
    <section className="py-24 sm:py-32 border-t border-border">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-background-elevated px-6 sm:px-12 py-16">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-green-600/45 blur-3xl" />

          <FadeIn className="flex flex-col items-center text-center gap-4 mb-10 relative z-10">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Minha trajetória
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
              Experiência, formação e diferenciais
            </h2>
          </FadeIn>

          <div className="relative z-10 flex justify-center mb-10">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-background p-1.5">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = active === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActive(tab.key)}
                    className={`relative flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                      isActive ? "text-primary-foreground" : "text-muted hover:text-primary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="journey-tab-pill"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <Icon size={16} className="relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {active === "experiencia" && (
                <motion.div
                  key="experiencia"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  {experiences.map((exp) => (
                    <div
                      key={exp.year}
                      className="rounded-2xl border border-border bg-background px-5 py-5"
                    >
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-3">
                        {exp.year}
                      </span>
                      <h3 className="font-semibold mb-2 leading-snug">{exp.role}</h3>
                      <ul className="flex flex-col gap-1.5">
                        {exp.responsibilities.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted">
                            <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {active === "formacao" && (
                <motion.div
                  key="formacao"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {education.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border bg-background px-5 py-5"
                    >
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-3">
                        {item.period}
                      </span>
                      <h3 className="font-semibold mb-1 leading-snug">{item.title}</h3>
                      <p className="text-sm text-primary mb-2">{item.institution}</p>
                      <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {active === "diferenciais" && (
                <motion.div
                  key="diferenciais"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {differentials.map((item) => {
                    const Icon = differentialIcons[item.icon] ?? Sparkles;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background px-5 py-4 transition-all duration-300 hover:border-primary/50"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon size={18} />
                        </span>
                        <div>
                          <h4 className="font-semibold leading-snug mb-1">{item.title}</h4>
                          <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
