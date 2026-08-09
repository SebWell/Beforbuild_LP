import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="Cette page n'existe pas ou a été déplacée."
      homeLabel="Retour à l'accueil"
    />
  );
}
