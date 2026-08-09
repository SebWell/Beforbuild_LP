import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="Diese Seite existiert nicht oder wurde verschoben."
      homeLabel="Zurück zur Startseite"
      homeHref="/de"
    />
  );
}
