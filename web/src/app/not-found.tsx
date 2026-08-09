import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: "160px 20px", textAlign: "center" }}>
      <h1 style={{ marginBottom: 12 }}>404</h1>
      <p style={{ color: "var(--muted)", marginBottom: 24 }}>
        Cette page n'existe pas ou a été déplacée.
      </p>
      <Link href="/" className="btn-primary" style={{ textDecoration: "none" }}>
        Retour à l'accueil
      </Link>
    </main>
  );
}
