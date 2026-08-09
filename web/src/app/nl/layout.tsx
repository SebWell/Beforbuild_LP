// Sous-arbre nl. Bascule <html lang> avant peinture + corpus GEO localisé.
export default function nlLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='nl'" }} />
      <link rel="llms" href="/nl/llms.txt" />
      {children}
    </>
  );
}
