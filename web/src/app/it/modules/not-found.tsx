import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="Questa pagina non esiste o è stata spostata."
      homeLabel="Torna alla home"
      homeHref="/it"
    />
  );
}
