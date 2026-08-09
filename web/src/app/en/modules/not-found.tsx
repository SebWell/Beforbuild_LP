import { NotFoundContent } from "@/components/not-found-content";

export default function ModulesNotFound() {
  return (
    <NotFoundContent
      text="This page does not exist or has been moved."
      homeLabel="Back to home"
      homeHref="/en"
    />
  );
}
