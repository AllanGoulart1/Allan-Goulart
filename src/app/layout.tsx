import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://allangoulart.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Allan Goulart | Desenvolvedor Full Stack",
    template: "%s | Allan Goulart",
  },
  description:
    "Desenvolvedor Full Stack especializado em Next.js, Node.js, TypeScript e Java. Criação de sites, landing pages, sistemas web e APIs personalizadas.",
  keywords: [
    "Allan Goulart",
    "Desenvolvedor Full Stack",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Java",
    "Desenvolvimento de sites",
    "Landing pages",
    "Sistemas web",
    "APIs",
  ],
  authors: [{ name: "Allan Goulart" }],
  creator: "Allan Goulart",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Allan Goulart | Desenvolvedor Full Stack",
    title: "Allan Goulart | Desenvolvedor Full Stack",
    description:
      "Desenvolvedor Full Stack especializado em Next.js, Node.js, TypeScript e Java. Criação de sites, landing pages, sistemas web e APIs personalizadas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Allan Goulart | Desenvolvedor Full Stack",
    description:
      "Desenvolvedor Full Stack especializado em Next.js, Node.js, TypeScript e Java. Criação de sites, landing pages, sistemas web e APIs personalizadas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
