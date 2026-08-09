import type { JSX } from "react";
import Link from "next/link";

// Page 404 stylée, partagée entre la racine et les segments modules (FR + langues).
export function NotFoundContent({
  text,
  homeLabel,
  homeHref = "/",
}: {
  text: string;
  homeLabel: string;
  homeHref?: string;
}): JSX.Element {
  return (
    <main style={{ padding: "160px 20px", textAlign: "center" }}>
      <h1 style={{ marginBottom: 12 }}>404</h1>
      <p style={{ color: "var(--muted)", marginBottom: 24 }}>{text}</p>
      <Link href={homeHref} className="btn-primary" style={{ textDecoration: "none" }}>
        {homeLabel}
      </Link>
    </main>
  );
}
