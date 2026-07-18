"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig } from "@/lib/data";

const socials = [
  {
    label: "E-mail",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: GithubIcon,
  },
  {
    label: "WhatsApp",
    href: siteConfig.whatsapp,
    icon: MessageCircle,
  },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const phone = formData.get("phone")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const lines = [
      `Olá, me chamo ${name}.`,
      `E-mail: ${email}`,
      phone && `Telefone: ${phone}`,
      "",
      message,
    ].filter(Boolean);

    const whatsappUrl = `${siteConfig.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;

    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="contato" className="relative py-24 sm:py-32 border-t border-border overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[550px] rounded-full bg-green-600/45 blur-3xl" />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <FadeIn className="flex flex-col gap-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contato
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Vamos tirar seu projeto do papel?
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">
              Preencha o formulário com os detalhes do seu projeto e retorno o
              quanto antes com uma proposta personalizada para o seu negócio.
            </p>

            <div className="flex flex-col gap-3 mt-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background-elevated px-5 py-4 transition-all duration-300 hover:border-primary/50 hover:-translate-x-1 w-full sm:w-fit sm:min-w-[240px]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={18} width={18} height={18} />
                    </span>
                    <span className="font-medium">{social.label}</span>
                  </a>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-background-elevated p-6 sm:p-8"
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-muted">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  className="rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-muted">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-medium text-muted">
                  Telefone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(00) 00000-0000"
                  className="rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-muted">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Conte um pouco sobre o seu projeto..."
                  className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-all duration-300 hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:-translate-y-0.5"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={18} />
                    Mensagem enviada!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Solicitar orçamento
                  </>
                )}
              </button>
            </form>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
