import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="Deze pagina bestaat niet of is verplaatst."
      homeLabel="Terug naar start"
      homeHref="/nl"
    />
  );
}
