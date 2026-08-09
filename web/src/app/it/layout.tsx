// Sous-arbre it. Bascule <html lang> avant peinture + corpus GEO localisé.
export default function itLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='it'" }} />
      <link rel="llms" href="/it/llms.txt" />
      {children}
    </>
  );
}
