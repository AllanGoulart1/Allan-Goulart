"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { Typewriter } from "@/components/ui/Typewriter";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { currentlyHighlights, heroDescription, siteConfig } from "@/lib/data";

const quickLinks = [
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

const socialLinks = [
  { label: "WhatsApp", href: siteConfig.whatsapp, icon: MessageCircle },
  { label: "GitHub", href: siteConfig.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: LinkedinIcon },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-12"
    >
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[550px] w-[750px] rounded-full bg-green-600/55 blur-3xl" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-7">

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:hidden w-56 sm:w-64 mx-auto"
            >
              <ProfilePhoto />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-6xl sm:text-7xl md:text-8xl font-normal tracking-tight text-foreground leading-[0.95] font-sans"
            >
              Allan
              <br />
              Goulart
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="max-w-xl text-base sm:text-lg text-muted leading-relaxed"
            >
              {heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                <Typewriter
                  phrases={[
                    "Atualmente Criando soluções digitais sob medida para negócios.",
                    "Ajudando empresas a crescer através da tecnologia.",
                  ]}
                />
              </h2>

              <ul className="flex flex-col gap-2.5">
                {currentlyHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex items-center gap-6 pt-2"
            >
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-primary"
                >
                  {link.label}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex items-center gap-3"
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
                  >
                    <Icon size={16} width={16} height={16} />
                  </a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <ProfilePhoto />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
