// Sous-arbre es. Bascule <html lang> avant peinture + corpus GEO localisé.
export default function esLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='es'" }} />
      <link rel="llms" href="/es/llms.txt" />
      {children}
    </>
  );
}
