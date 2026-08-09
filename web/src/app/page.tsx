import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { getHomeMetadata } from "@/lib/seo";
import { maybeRedirectByCountry } from "@/lib/i18n-redirect";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getHomeMetadata("fr");
}

export default async function Page() {
  await maybeRedirectByCountry();
  return <HomePage lang="fr" />;
}
