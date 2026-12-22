import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Logiciel Promoteur Immobilier & Agents IA", template: "%s" },
  description:
    "Logiciel promoteur immobilier avec agents IA intégrés : Bilan, Contrats, Planning, Documents, Commercial. Signature électronique. Demandez une démo.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    // Aucun token de vérification configuré pour l'instant.
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <meta name="theme-color" content="#171717" />
        <meta name="author" content="BeForBuild" />
        <meta name="robots" content="index, follow" />
        <meta name="company-founded" content="2025" />
        <meta name="company-founder" content="Sébastien Mignot" />
        <meta name="expertise-years" content="17" />
        <meta name="business-focus" content="Real Estate Development Project Management SaaS" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="llms" href="/llms.txt" />
      </head>
      <body>{children}</body>
    </html>
  );
}
