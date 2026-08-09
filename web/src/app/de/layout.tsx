// Sous-arbre de. Bascule <html lang> avant peinture + corpus GEO localisé.
export default function deLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='de'" }} />
      <link rel="llms" href="/de/llms.txt" />
      {children}
    </>
  );
}
