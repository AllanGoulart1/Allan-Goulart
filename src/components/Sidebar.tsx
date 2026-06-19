"use client";

import { Home, User, Briefcase, Code2, FolderGit2, Mail } from "lucide-react";

const items = [
  { label: "Início", href: "#hero", icon: Home },
  { label: "Sobre", href: "#sobre", icon: User },
  { label: "Experiência", href: "#experiencia", icon: Briefcase },
  { label: "Habilidades", href: "#habilidades", icon: Code2 },
  { label: "Projetos", href: "#projetos", icon: FolderGit2 },
  { label: "Contato", href: "#contato", icon: Mail },
];

export function Sidebar() {
  return (
    <>
      <aside className="hidden lg:flex fixed left-0 top-0 z-50 h-screen w-24 flex-col items-center justify-center gap-5 border-r border-border">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background-elevated text-muted transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
            >
              <Icon size={26} />
            </a>
          );
        })}
      </aside>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-border bg-background-elevated/95 backdrop-blur-sm px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className="flex h-12 w-12 items-center justify-center rounded-full text-muted transition-all duration-300 hover:text-primary active:scale-95"
            >
              <Icon size={24} />
            </a>
          );
        })}
      </nav>
    </>
  );
}
