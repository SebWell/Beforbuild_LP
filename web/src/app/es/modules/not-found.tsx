import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="Esta página no existe o ha sido movida."
      homeLabel="Volver al inicio"
      homeHref="/es"
    />
  );
}
