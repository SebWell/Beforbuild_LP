// Sous-arbre en. Bascule <html lang> avant peinture + corpus GEO localisé.
export default function enLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      <link rel="llms" href="/en/llms.txt" />
      {children}
    </>
  );
}
